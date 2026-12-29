#!/usr/bin/env node
/* ==========================================================================
   CODE MAP
   Writes a Markdown file that lists every section, its files and its components.
   It reads the header at the top of each file (see references/code-structure.md).

   HOW TO USE
   node code-map.mjs [--root .] [--src src] [--out CODE_MAP.md] [--check]

   --check writes nothing. It fails if a file has no header, if a header names the wrong
   file, or if the map is out of date.
   ========================================================================== */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const { values: options } = parseArgs({
  options: {
    root: { type: 'string', default: '.' },
    src: { type: 'string', default: 'src' },
    out: { type: 'string', default: 'CODE_MAP.md' },
    check: { type: 'boolean', default: false },
  },
});
const root = resolve(options.root);
const source = join(root, options.src);
const mapFile = join(root, options.out);
const SKIP = new Set(['node_modules', 'dist', 'build', '.git', '.next', 'coverage']);
const CODE = /\.(jsx?|tsx?|mjs|vue|svelte|astro)$/;
const NOT_CODE = /\.(test|spec|d)\.[a-z]+$/;

if (!existsSync(source)) {
  console.error(`There is no folder ${source}. Use --root and --src.`);
  process.exit(2);
}

/** Every code file inside a folder and the folders in it, in alphabetical order. */
const filesIn = (folder) =>
  readdirSync(folder, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      if (SKIP.has(entry.name)) return [];
      const path = join(folder, entry.name);
      if (entry.isDirectory()) return filesIn(path);
      return CODE.test(entry.name) && !NOT_CODE.test(entry.name) ? [path] : [];
    });

/** Reads one header: section, address, purpose and components. Null if there is none. */
function readHeader(file) {
  const path = relative(root, file).replaceAll('\\', '/');
  const header = readFileSync(file, 'utf8')
    .slice(0, 12000)
    .match(/\/\*[\s=*]*\n([\s\S]*?)\*\//)?.[1];
  const field = (name) => header?.match(new RegExp(`^[ *]*${name}: *(.+)$`, 'm'))?.[1].trim() || '';
  if (!field('SECTION')) return { path, missing: true };

  const lines = header.split('\n').map((line) => line.replace(/^ *\*? ?/, '').trim());
  const start = lines.findIndex((line) => /^COMPONENTS IN THIS FILE/.test(line));
  const about = lines
    .slice(0, start < 0 ? undefined : start)
    .filter((line) => line && !/^(SECTION|PAGE|FILE):/.test(line) && !/^=+$/.test(line))
    .join(' ');
  const components = [];
  for (const line of start < 0 ? [] : lines.slice(start + 1)) {
    const item = line.match(/^- *([\w$]+): *(.*)$/);
    if (item) components.push([item[1], item[2]]);
    else if (!line || /^=+$/.test(line)) {
      if (components.length) break;
    } else if (components.length) components.at(-1)[1] += ' ' + line; // a long line goes on
  }
  return {
    path,
    section: field('SECTION'),
    page: field('PAGE'),
    file: field('FILE'),
    about,
    components,
  };
}

const files = filesIn(source).map(readHeader);
const described = files.filter((file) => !file.missing);
const missing = files.filter((file) => file.missing);
const misplaced = described.filter((file) => file.file && file.file !== file.path);

const linkTo = (path) =>
  encodeURI(relative(dirname(mapFile), join(root, path)).replaceAll('\\', '/'));
const output = [
  '# Code map',
  '',
  'Which file and component belongs to which part of the site. Made by `code-map.mjs` from the header of each file.',
  '',
];
const sections = [...new Set(described.map((file) => file.section))].sort((a, b) =>
  a.localeCompare(b)
);
for (const section of sections) {
  output.push(`## ${section}`, '');
  for (const file of described.filter((item) => item.section === section)) {
    output.push(`### [${basename(file.path)}](${linkTo(file.path)})`, '');
    if (file.page) output.push(`Address: ${file.page}`, '');
    if (file.about) output.push(file.about, '');
    for (const [name, about] of file.components) output.push(`- \`${name}\`: ${about}`);
    if (file.components.length) output.push('');
  }
}
const text = output.join('\n').trimEnd() + '\n';

const componentCount = described.reduce((sum, file) => sum + file.components.length, 0);
console.log(
  `${described.length} files with a header, ${componentCount} components, ${sections.length} sections`
);
if (missing.length)
  console.log(
    `${missing.length} without a header:\n  ${missing.map((file) => file.path).join('\n  ')}`
  );
if (misplaced.length)
  console.log(
    `${misplaced.length} name the wrong file:\n  ${misplaced.map((file) => `${file.path} says ${file.file}`).join('\n  ')}`
  );

if (options.check) {
  const current = existsSync(mapFile) && readFileSync(mapFile, 'utf8') === text;
  if (!current) console.log(`${options.out} is out of date. Run this again without --check.`);
  process.exitCode = missing.length || misplaced.length || !current ? 1 : 0;
} else {
  writeFileSync(mapFile, text);
  console.log(`Written: ${options.out}`);
}
