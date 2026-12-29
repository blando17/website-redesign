# Checking and handing over

## Contents

- [Checks after each section](#checks-after-each-section)
- [Checking the whole site](#checking-the-whole-site)
- [Comparing two versions](#comparing-two-versions)
- [When a check fails](#when-a-check-fails)
- [Privacy](#privacy)
- [What to deliver](#what-to-deliver)
- [What to tell the person](#what-to-tell-the-person)

## Checks after each section

- [ ] Everything from the original is there, or the person was told what went and why
- [ ] Laptop (1440), tablet (768) and phone (375 to 390): no sideways scrolling, no cut-off names
- [ ] Light and dark, if the site has both
- [ ] Text contrast at least 4.5:1, controls at least 3:1, including text over glows and tints
- [ ] Every button does something, and undo works
- [ ] Keyboard: Tab reaches everything, focus is visible, Escape closes pop-ups
- [ ] Nothing jumps when clicked
- [ ] Counts match the lists they open
- [ ] Empty, long and extreme content
- [ ] No errors in the browser console
- [ ] It looks like the same product as the section before

Run `scripts/audit-page.js` before and after, and compare the counts. The numbers point to places to look. They don't prove that a design is good.

## Checking the whole site

With more than about ten pages, script it. Take the addresses from the menu or the page list, open each one, and record errors, sideways scrolling and the audit counts. Then look at a sample yourself, in every theme. State the split: "All 176 pages open without errors. I looked closely at 12."

Test changes to data on a copy of the data. Pressing every button in a script on real records can delete them.

## Comparing two versions

After restructuring code, show that nothing changed:

1. Run the old and the new version side by side with the same example data and the same fixed date.
2. Open the same address in both and compare the page's HTML, ignoring generated ids and file names.
3. Compare text colour, background, size and position of the visible elements.
4. Repeat on phone size and in dark.
5. Press each button in both and compare again. Close whatever it opened before the next one.

Bars caught halfway through an animation give small differences in width. Check that this is the reason, instead of assuming it.

## When a check fails

Find out whether the site or the check is wrong before changing either. A script that looks for straight quotes on a page with curly ones reports a broken button that works. A check that leaves a panel open reports differences on every page after it.

Report a failure you couldn't explain. Don't loosen the check until it passes.

## Privacy

Before anything leaves the computer:

- [ ] No keys or passwords in the code, or in files that get sent. Keys used in a browser are public
- [ ] No real customers: names, emails, phone numbers, companies, and screenshots of them
- [ ] No personal folder paths or names in comments
- [ ] `.env`, data folders, `node_modules` and build output are ignored and not in the delivery

```bash
node <skill folder>/scripts/check-handover.mjs path/to/folder --private real-values.txt
```

`real-values.txt` is a list you make from the real records, one value per line. Keep it outside the folder you deliver, and leave out the company's own name. The script prints the file and the line of your list, never the value. Common words that are also a customer's name can match by chance, so look before you change anything.

If a key was ever pasted in a chat, an email or the code, advise replacing it.

## What to deliver

| They need | Give |
|---|---|
| A look for a manager | One self-contained HTML file with example data, or a private link they agree to |
| Code for a developer | A clean folder: README, code map, lock file, example data, no leftovers |
| A decision | Two or three screenshots, before and after |

For a code folder, prove that it starts: copy it to an empty place, install, build and open it. A folder that only works beside its old parent folder isn't finished.

Ask before publishing or sending anything.

## What to tell the person

Lead with what they have now and how to open it. Then what changed, what you checked and to what extent, and what is not done or not connected. Use plain words, and skip the list of every file you touched.
