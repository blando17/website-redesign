# Organising the code

The aim: someone new sees a thing on screen and finds its code within a minute.

## Contents

- [Folders](#folders)
- [Names](#names)
- [File headers](#file-headers)
- [Comments](#comments)
- [Readable code](#readable-code)
- [Styles](#styles)
- [Data](#data)
- [README and code map](#readme-and-code-map)
- [Extras and experiments](#extras-and-experiments)
- [Restructuring safely](#restructuring-safely)

## Folders

Follow the framework's own conventions where it has them (Next.js, Rails, WordPress and so on), and use this as the idea inside them. For a plain React and Vite site:

```
project/
├── README.md             How to run it, and where things are
├── CODE_MAP.md           Page → address → file → components (generated)
├── public/assets/        Logo and pictures
├── scripts/              Small tools for developers
└── src/
    ├── main.jsx          START HERE
    ├── app/              Frame, and the list of every page address
    ├── layout/           Menu and top bar
    ├── pages/            One folder per section, named as the menu names it
    ├── components/       Pieces that several sections share
    ├── data/             Example data, and what each list contains
    ├── services/         The one place that talks to a server
    ├── styles/           theme → shared → one file per section
    ├── utils/            Small helpers without any screen
    └── extras/           Experiments that aren't part of the product
```

A component starts in its section's folder. Move it to `components/` when a second section uses it, not before.

## Names

| Thing | Name | Example |
|---|---|---|
| Page | What the menu calls it | `Tickets.jsx` |
| Pieces for one section | Section and "Parts" | `CallParts.jsx` |
| Rules without a screen | Section and "Logic" | `ticketsLogic.js` |
| Variables | What it holds | `ticket`, `openLeads`, not `t`, `arr2` |
| Yes or no | Reads as a question | `isLate`, `hasOwner` |

Short names are fine in one-line callbacks where the meaning is obvious.

## File headers

Each file says which part of the site it is:

```js
/* ==========================================================================
   SECTION: Tickets
   PAGE:    #/tickets
   FILE:    src/pages/tickets/Tickets.jsx

   The ticket list, the open ticket and its details. The most urgent comes first.

   COMPONENTS IN THIS FILE
   - Tickets: The page in three parts: list, open ticket, details.
   - TimeLeft: How long is left to answer, or how late it is.
   ========================================================================== */
```

Above each component, a short divider with its name and purpose. Inside a large one, mark the parts by the title seen on screen, so a search for the title finds the code:

```jsx
{/* PART: Upcoming meetings */}
```

`scripts/code-map.mjs` reads these headers, so keep the words `SECTION:`, `PAGE:`, `FILE:` and `COMPONENTS IN THIS FILE`. For a small site (under about 15 files), a one-line comment on each file and a good README are enough.

## Comments

Explain what the code can't say: why, limits, order, surprises.

```js
// Good: The clock stops while we wait for the customer.
// Good: The order of these imports matters: data must load before the pages.
// Useless: Loop over tickets.
```

Write in full, simple sentences. Many readers have English as a second language.

## Readable code

- One step per line. Return early instead of nesting.
- A component much longer than one or two screens usually hides two components.
- No figures without a name: `const ANSWER_LIMIT_MINUTES = 45`.
- One rule in one place. If a card counts late items, the list behind it uses the same function.
- A formatter (such as Prettier) decides the spacing. Commit its settings.
- Don't add a library for something ten lines can do, and don't write by hand what a small, trusted library does well.

## Styles

```
styles/
├── index.css         Imports everything. The order matters, and says so
├── 1-theme/          tokens.css: every colour, size and corner. Dark theme
├── 2-shared/         Layout, menu, buttons, panels, lists
├── 3-pages/          One file per section
└── textures/
```

Pages use named values (`var(--accent)`), never typed-in colours. Test: can the whole site change colour by editing one file?

With Tailwind or a component library, the same idea applies: put the values in its theme configuration, and make shared components instead of repeating long class lists.

## Data

- Example data in its own folder, clearly invented: names from no real customer, addresses at `.example`, phone numbers from the reserved 555-01xx range.
- One service file for loading and saving. Its comments say what a real server must return.
- If dates matter ("3 days late"), fix the example's "today", and say so.

## README and code map

Fill in `assets/README-template.md`. A README answers, in this order: what is this, how do I start it, where is everything, how do I find the code for what I see, how do I change common things, what is not built yet.

Then make the map:

```bash
node <skill folder>/scripts/code-map.mjs --root . --src src --out CODE_MAP.md
```

Copy the script into the project's `scripts/` and add `"map": "node scripts/code-map.mjs"` to `package.json`, so the next developer can update it. `--check` fails if a file has no header or the map is out of date.

## Extras and experiments

If part of the project was a trial and not asked for, keep it in `extras/`, mark every import of it with `// EXTRA`, and give it a README that says what it is, whether the site needs it, and how to take it out.

## Restructuring safely

Restructuring means the site looks and works exactly the same afterwards.

1. **Work on a copy**, or a branch. The old version stays runnable for comparison.
2. **Change one kind of thing at a time:** move files, then rename, then format, then comment. Build after each.
3. **For many files, script it.** A script that can run again from the start is safer than hundreds of hand edits. Rename with a real parser (TypeScript's, Babel's), never with find and replace, because `t` in one function isn't `t` in the next.
4. **Read what the script produced.** Generated names can be wrong while the code still works: check a sample from every folder, and correct misleading ones by hand.
5. **Look for undeclared names** after moving code. A build can pass while a page fails when it is opened.
6. **Compare every page**, old and new. See `checks-and-handover.md`.
7. Don't fix design or behaviour on the way. Write it down and do it afterwards.
