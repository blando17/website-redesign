---
name: website-redesign
description: Turns a generic, AI-looking or messy website, web app or dashboard into one with a clear, professional design and good user experience, and organises its code so the next developer understands it. Covers finding design flaws, a small design system, colour, type, icons, textures, dark theme, menus, dashboards, lists and forms, then file structure, comments, README, code map and handover. Use it whenever someone says a site looks AI-made, sloppy, dull, cheap, scattered, inconsistent or unprofessional, asks to redesign, polish, modernise or improve the UI or UX of an existing site, asks why their page looks bad, or wants frontend code cleaned up, restructured, commented, documented or made ready to hand over, even if they never say "redesign".
---

# Website redesign

Take a site that works but looks generic, and give it a design with a point of view, pages that answer a question, and code someone else can take over.

Two ideas run through everything here:

- **"AI-looking" means undecided.** The same card, the same icon in a box, the same grey everywhere: these appear when nobody chose what matters. The cure is deciding, not decorating.
- **One system, many pages.** Fix the look once in shared pieces, then build pages from them. Styling page by page brings the inconsistency back.

## Pick the part you need

| The person wants | Do | Read first |
|---|---|---|
| "Make my site look better", a full redesign | Steps 1 to 6 | `references/ai-look-checklist.md` |
| One page or part improved | Steps 1, 3 and 5 for that page, using the site's existing styles | `references/ux-patterns.md` |
| "Why does this look bad?" | Step 1 only. Report, and change nothing | `references/ai-look-checklist.md` |
| Code cleaned up, documented, handed over | Step 6 | `references/code-structure.md` |

Read the other references when their step comes, not all at once.

## Before you start

Find out, from the project before the person:

- **What must stay.** Names, content, order, links and logo stay unless they say otherwise. A redesign that quietly drops a feature is a failure, however good it looks.
- **How far to go.** Design only, or working features too? If they ask for pages and design, use example content and don't build engines, integrations or servers.
- **Whose data it is.** Real customer records stay on their machine. Test anything that changes data on a copy.
- **A reference they like.** One screenshot says more than a page of adjectives. Take the idea from it, not the brand.

Make a backup, or check that the work is in version control, before the first edit.

## Step 1: Find the flaws

Look before you theorise. Open the site at laptop and phone size, in light and dark if it has both, and take screenshots.

1. List everything on the page. This is your checklist for "nothing was lost".
2. Run `scripts/audit-page.js` in the page (paste it into the browser console, or run it with a browser tool). It counts what the eye gets used to: icons on the first screen, boxed icons, text sizes, corner sizes, weak contrast, small buttons.
3. Go through `references/ai-look-checklist.md`.
4. Look up how two or three good products solve the same problem. Say which sources you read in full and which you only saw in search results.
5. Write the findings as a table: **what is wrong → what will change**. Order it by how much it hurts the person using the page.

For a large site, show this and agree a plan in parts before building. One part should be small enough to review in a few minutes.

## Step 2: Set the system

Read `references/design-system.md`. Start from `assets/tokens.css` and replace its values with the brand's own.

Decide these once, and write them down in the project:

- What each colour **means**. A colour with no meaning is noise.
- Five or six text sizes, with a clear jump between body text and titles.
- One icon set, three sizes, and a list of the places icons are *not* used.
- Which surface each thing sits on: page, zone, card, pop-up.
- One element that belongs to this product and nobody else's.

Then build the shared pieces: page header, panel, key number, list, form, pop-up, empty state.

**Try it on one real page first and show it.** Choose a page they use daily. Their reaction to one page costs an hour, and to forty pages costs a week.

## Step 3: Design each page

Read `references/ux-patterns.md` for the kind of page you are on.

For every page, in this order:

1. **Name the one question it answers**, such as "Who should I call now?". Put the answer at the top.
2. **Remove repeats.** If the same number appears in three places, keep the one that leads somewhere.
3. **Group what is left** into two to four parts with clear titles.
4. **Give it a hierarchy.** Squint at a screenshot. If nothing stands out, or everything does, it isn't finished.
5. **Make it honest.** Real figures come from real data. Example content is labelled as an example.
6. **Design the other states:** empty, loading, error, very long names, zero and very large numbers.

## Step 4: Repeat without drifting

Apply the shared pieces section by section. After each section, compare it beside the first one: same title sizes, spacing, header and icon rules.

If a page needs something new, add it to the shared pieces, not to the page. When feedback on one page applies to all ("too many icons"), fix the rule and then every page. Fixing only the page in the screenshot is the most common way to disappoint someone.

## Step 5: Check it

Read `references/checks-and-handover.md`. The short version:

- Every page at laptop, tablet and phone width: no sideways scrolling, no cut-off names.
- Light and dark: text contrast at least 4.5:1.
- Click the things you changed. A row that jumps when clicked is a design flaw that no screenshot shows.
- The counts on cards match the lists they open.
- Look at the result with your own eyes. Automatic checks don't see "dull" or "crowded".

Report what you checked and what you didn't.

## Step 6: Organise the code

Read `references/code-structure.md`. In short:

- One folder per section of the site, named as the menu names it.
- Theme, shared pieces and page styles in separate files.
- A header on each file that says which part of the site it is, its address and what is in it.
- Comments that explain *why*. Names that explain *what*.
- A README that gets a new developer running in five minutes.
- A code map from page to file, made by `scripts/code-map.mjs`.

Restructuring must not change the design. Compare old and new page by page, and keep restructuring apart from redesigning so a difference always has one cause.

Before handing over, run `scripts/check-handover.mjs` on the folder. It looks for keys, personal details, leftovers and broken links.

## Working with the person

- **Vague feedback is precise about the feeling.** "Just structured, not designed" usually means weak titles, no separation between parts and nothing to land on. "Dull" means no colour with a job. The checklist maps common words to causes.
- **Give one recommendation** with its reason, not a menu of five.
- **Correct your own rules.** If a texture looked good in your head and broken on the page, take it out and write down why, so it doesn't come back.
- **Keep notes in the project:** design rules, decisions and what is still open. The next session, or the next person, starts from there.

## What is in this skill

| File | Use it for |
|---|---|
| `references/ai-look-checklist.md` | Finding what makes a site look generic, and what to do instead |
| `references/design-system.md` | Colour, type, icons, surfaces, textures, dark and glass themes |
| `references/ux-patterns.md` | Menus, dashboards, lists, forms, messages, settings, AI features, wording |
| `references/code-structure.md` | Folders, names, headers, comments, README, safe restructuring |
| `references/checks-and-handover.md` | Testing, comparing versions, privacy, what to deliver |
| `assets/tokens.css` | A starting theme file, light and dark |
| `assets/README-template.md` | A README to fill in for the project |
| `scripts/audit-page.js` | Counts design problems on an open page |
| `scripts/code-map.mjs` | Writes the code map from the file headers |
| `scripts/check-handover.mjs` | Looks for keys, private details and leftovers before delivery |
