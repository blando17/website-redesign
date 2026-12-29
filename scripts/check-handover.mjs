#!/usr/bin/env node
/* ==========================================================================
   CHECK A FOLDER BEFORE HANDING IT OVER
   Looks for keys, private details, leftovers and broken links. It changes nothing.

   HOW TO USE
   node check-handover.mjs path/to/folder [--private real-values.txt]

   --private is a text file with one real value per line (names, emails, phone numbers).
   Keep it outside the folder, and leave out your own company's name. Found values are
   never printed: the result gives the file and the line of the value in your list.

   PROBLEM must be fixed before sending. LOOK needs a person to decide.
   ========================================================================== */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: { private: { type: 'string' } },
});
const root = resolve(positionals[0] || '.');
if (!existsSync(root)) {
  console.error(`There is no folder ${root}.`);
  process.exit(2);
}

const problems = [];
const looks = [];
const BIG = 5 * 1024 * 1024;
const NOT_TEXT = new Set(
  '.png .jpg .jpeg .webp .gif .ico .avif .glb .woff .woff2 .ttf .otf .mp4 .mp3 .pdf .zip'.split(' ')
);

/* ---- Every file, and folders that shouldn't be sent ---- */
const files = [];
(function walk(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    const name = relative(root, path);
    if (entry.isSymbolicLink())
      looks.push(`${name}: a link to another place, which may not exist on their computer`);
    else if (entry.isDirectory()) {
      if (['node_modules', 'dist', 'build', '.next', 'coverage', '.git'].includes(entry.name))
        looks.push(`${name}/: usually left out of a delivery`);
      else walk(path);
    } else files.push({ path, name });
  }
})(root);

/* ---- What to look for in the text ---- */
const KEYS = [
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['Google key', /\bAIza[\w-]{35}\b|\bAQ\.[\w-]{30,}/],
  ['OpenAI or Anthropic key', /\bsk-(?:ant-|proj-)?[\w-]{24,}/],
  ['AWS key', /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/],
  ['GitHub token', /\bgh[pousr]_[A-Za-z0-9]{36,}|\bgithub_pat_\w{40,}/],
  ['Slack token', /\bxox[abprs]-[\w-]{10,}/],
  ['Stripe key', /\b[sr]k_live_\w{16,}/],
  ['password in an address', /\b\w+:\/\/[^\s:/@'"]+:[^\s@/'"$<{]{4,}@/],
];
const NAMED_SECRET =
  /(?:api[_-]?key|secret|password|access[_-]?token)["']?\s*[:=]\s*["']([^"'\s]{16,})["']/i;
const HOME_FOLDER = /(?:\/Users\/|\/home\/|C:\\Users\\)[\w.-]+/;
const EXAMPLE_EMAIL =
  /@(?:[\w-]+\.)*(?:example(?:\.\w+)?|test|invalid|localhost|company\.com|email\.com|domain\.com)$/i;
const LEFTOVER =
  /(?:^|\/)(?:\.DS_Store|Thumbs\.db|.*\.(?:bak|orig|old|swp|log)|.* copy\b.*|.*[-_](?:old|backup|final2?)\.\w+)$/i;

const privateValues = options.private
  ? readFileSync(options.private, 'utf8')
      .split('\n')
      .map((line, index) => ({ value: line.trim().toLowerCase(), line: index + 1 }))
      .filter((item) => item.value.length >= 5)
  : [];
const digitsOf = (text) => text.replace(/\D/g, '');
// 555-01xx numbers are reserved for examples, so they belong to nobody.
const isExamplePhone = (digits) => /55501\d\d$/.test(digits);
const privatePhones = new Map(
  privateValues
    .map((item) => [digitsOf(item.value), item.line])
    .filter(([digits]) => digits.length >= 8 && !isExamplePhone(digits))
    .map(([digits, line]) => [digits.slice(-8), line])
);
const privateTexts = privateValues.filter((item) => /[a-z\u0080-\uffff]/.test(item.value));
const isWordPart = (character) => character !== undefined && /[\p{L}\p{N}_]/u.test(character);
function containsWord(text, word) {
  for (let at = text.indexOf(word); at >= 0; at = text.indexOf(word, at + 1)) {
    if (!isWordPart(text[at - 1]) && !isWordPart(text[at + word.length])) return true;
  }
  return false;
}

/* ---- Look at each file ---- */
let packed = 0;
for (const { path, name } of files) {
  const size = statSync(path).size;
  const isLock = /(?:package-lock\.json|yarn\.lock|pnpm-lock\.yaml)$/.test(name);
  if (/(?:^|\/)\.env(?:\.|$)/.test(name) && !/example|sample|template/.test(name))
    problems.push(`${name}: a settings file that usually holds keys`);
  if (LEFTOVER.test(name)) looks.push(`${name}: looks like a leftover`);
  if (size > BIG) looks.push(`${name}: ${(size / 1024 / 1024).toFixed(1)} MB`);
  if (NOT_TEXT.has(extname(name).toLowerCase()) || size > 4 * BIG) continue;

  const text = readFileSync(path, 'utf8');
  if (text.includes('\u0000')) continue;
  const lineOf = (index) => text.slice(0, index).split('\n').length;

  for (const [kind, pattern] of KEYS) {
    const found = text.match(pattern);
    if (found) problems.push(`${name}:${lineOf(found.index)}: ${kind}`);
  }
  const named = !isLock && text.match(NAMED_SECRET);
  if (named && !/your|example|placeholder|xxx|\*\*\*|process\.env|sample/i.test(named[1]))
    looks.push(`${name}:${lineOf(named.index)}: a value called key, secret or password`);
  const home = text.match(HOME_FOLDER);
  if (home) looks.push(`${name}:${lineOf(home.index)}: a personal folder path`);

  if (!isLock) {
    const emails = new Set(
      (text.match(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g) || []).filter(
        (email) => /\.[a-z]{2,}$/i.test(email) && !EXAMPLE_EMAIL.test(email)
      )
    );
    if (emails.size)
      looks.push(
        `${name}: ${emails.size} email address${emails.size > 1 ? 'es' : ''} that may be real`
      );
  }

  if (privateValues.length) {
    const lower = text.toLowerCase();
    const names = privateTexts
      .filter((item) => containsWord(lower, item.value))
      .map((item) => item.line);
    const phones = (text.match(/\+?\d[\d ().-]{7,}\d/g) || [])
      .map((phone) => privatePhones.get(digitsOf(phone).slice(-8)))
      .filter(Boolean);
    const lines = [...new Set([...names, ...phones])].sort((a, b) => a - b);
    if (lines.length)
      problems.push(
        `${name}: a private value (line ${lines.slice(0, 8).join(', ')}${lines.length > 8 ? '…' : ''} of your list)`
      );
  }

  if (
    /\.(?:jsx?|tsx?|css|vue|svelte)$/.test(name) &&
    text.split('\n').some((line) => line.length > 400)
  )
    packed++;

  // Links in Markdown files that point to a file in the project
  if (/\.md$/i.test(name)) {
    for (const [, link] of text.matchAll(/\]\((?!https?:|mailto:|#|\[)([^)\s#]+)(?:#[^)]*)?\)/g)) {
      if (!existsSync(join(dirname(path), decodeURIComponent(link))))
        problems.push(`${name}: the link ${link} leads nowhere`);
    }
    if (/\]\(\[|^# \[/m.test(text)) looks.push(`${name}: parts of the template are not filled in`);
  }
}

/* ---- The folder as a whole ---- */
const has = (pattern) => files.some((file) => pattern.test(file.name));
if (!has(/^readme(\.md)?$/i)) problems.push('There is no README');
if (
  has(/^package\.json$/) &&
  !has(/^(?:package-lock\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb?)$/)
)
  looks.push('No lock file, so another computer may install other versions');
if (has(/^package\.json$/) && !has(/^\.gitignore$/)) looks.push('No .gitignore');
if (packed) looks.push(`${packed} code files have very long lines. Run a formatter`);

console.log(`${files.length} files checked in ${root}`);
if (!options.private)
  console.log('Real names were not checked. Use --private with a list of them.');
for (const problem of problems) console.log(`PROBLEM  ${problem}`);
for (const look of looks) console.log(`LOOK     ${look}`);
if (!problems.length && !looks.length)
  console.log('Nothing found. Still read it through once yourself.');
process.exitCode = problems.length ? 1 : 0;
