# The design system

A small set of decisions, made once and used everywhere. The examples show how to decide. **Don't copy the example colours and shapes into every project**, or all your sites will look alike, which is the problem you came to fix.

## Contents

- [Start from the brand](#start-from-the-brand)
- [Colour](#colour)
- [Type](#type)
- [Icons](#icons)
- [Surfaces and texture](#surfaces-and-texture)
- [Dark theme](#dark-theme)
- [Glass](#glass)
- [Shared pieces](#shared-pieces)
- [Write it down](#write-it-down)

## Start from the brand

Take colours from the logo and existing material. Then choose **one element that belongs to this product**: a header band, a way of drawing stages, a texture taken from the logo's shape. Use it on every section, and keep the rest quiet.

Logo colours often fail as button or text colours. Make a deeper version for text and buttons, and keep the original for large shapes.

## Colour

Give each colour a job, and write the job beside it in the theme file:

| Job | Example |
|---|---|
| You can act on this, or this is selected | One accent colour |
| State | Green good, amber waiting, red late or failed |
| Place | One colour for each section or stage, used for its background tint and heading |
| Special | One colour kept for a single feature, such as AI |

- Tags: pale fill, darker text of the same colour.
- Colour never works alone. Put a word beside it, for people who can't tell the colours apart.
- Filled colour is for a few cards that need attention. If six cards are filled, none stands out.
- Text contrast: at least 4.5:1. Edges of inputs and other controls: at least 3:1 ([WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)). Measure it, because pale borders on inputs are easy to miss.

**How much colour?** Lists and tables: little, in tags and small marks. Overview pages: more, with tinted zones and a few filled cards. The same restraint on both makes the overview look unfinished.

## Type

Five or six sizes for the whole site. For a working app, for example: 12 small notes, 13 to 14 body, 16 to 17 panel titles, 22 to 26 group titles, 30 page title, 34 key numbers.

- Panel titles must be clearly larger or bolder than body text. When they match, a page looks like a form.
- Numbers in columns use equal-width digits (`font-variant-numeric: tabular-nums`).
- One font family is enough for an app. The system font is a sound choice. A brand or marketing site gains more from a distinctive title font.

## Icons

Icons are where a site most often looks cheap, so set the rules before drawing any.

1. **One set.** For example [Phosphor](https://github.com/phosphor-icons/core): free, with outline, filled and two-tone versions. Include only the icons you use.
2. **Three sizes**, such as 16 in buttons, 20 alone, 24 in the menu. One larger size for empty pages.
3. **No box** behind an icon.
4. **No icon beside** page titles, card titles, key figures, tabs, sub-pages or status labels.
5. **Buttons** get one only for actions known by sight: add, search, call, send, edit, copy, delete, import, export, refresh.
6. **Filled means "in use now"**: the current section, a starred item.
7. **Rows don't repeat an icon** unless it tells the rows apart, such as the channel of a message.
8. A button with only an icon needs a name for screen readers and a tooltip.

Check: count the icons on the first screen. Going from about 16 to about 6 on typical pages of a large CRM made it calmer without losing any function.

## Surfaces and texture

From back to front: page, zone, card, pop-up. Each has one look.

- **Page:** one smooth tint, with no pattern.
- **Zone:** a tinted area holding one part of the page, with a large title.
- **Card or panel:** near white, or fading into a light tint of its zone.
- **Pop-up:** solid, with a real shadow.

Separate areas with surface colour before adding more lines.

**Texture** fills space that would look forgotten:

| Place | Texture |
|---|---|
| A panel with one figure, or a short list | Soft lines in a corner, away from the text |
| Header band | The same lines, drawn for a wide shape |
| Chart | Faint dots or a grid, like graph paper |
| Tables, long lists, body text | None. A pattern behind rows makes them harder to read |

Keep a texture inside one card where all of it is visible. The same dots across columns, gaps and page look broken, because everything on top cuts them up.

## Dark theme

- Not an inverted light theme. Choose its colours, then check contrast again.
- Raise surfaces by making them lighter, since shadows hardly show.
- Text on a filled colour needs its own named value (`--on-fill`). If it reuses the card colour, it breaks as soon as the card colour changes.
- Check things that stay light, such as document or email previews.

## Glass

Do this only if asked, or if it suits the product. It needs something behind it to look like glass.

- Near-black page with two or three large, still, coloured glows.
- See-through cards with a thin bright top edge, and blur where content passes behind.
- Menus, side panels, pop-ups and sticky bars stay **solid**, or the text behind shows through.
- One bright solid card or button for each view, to give the eye a place to land.
- Measure text against the brightest part of the glow, not the average.
- Blur is expensive. Use it on a few fixed bars, not on every row, and respect `prefers-reduced-transparency`.

Because every surface uses named values, the whole theme can be one file that changes those values. That also makes it easy to undo.

## Shared pieces

Build these before the second page:

| Piece | Notes |
|---|---|
| Page header | Title, one main button, two to four key figures |
| Attention cards | A big number and what it means. Opens the list behind it |
| Zone | Title, one line of explanation, tinted background |
| Panel | Title, short note, at most one link |
| Key number | Label, value, change from before in words |
| List page | See `ux-patterns.md` |
| Form and pop-up | See `ux-patterns.md` |
| Charts | Bars, months, one ring. Labels beside the data |
| Empty state | One sentence and one button |

## Write it down

Put a "Design rules" section in the project's notes: what each colour means, sizes, icon rules, which texture goes where, and *why* for anything that was tried and rejected. Without the reason, the rejected idea comes back.
