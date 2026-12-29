# What makes a site look AI-made, and what to do instead

One of these on a page means nothing. Several together are what people notice. Several points here are design opinion rather than proven fact, so when you report them, say what they do to *this* page.

## Contents

- [Look](#look)
- [Layout](#layout)
- [Words and numbers](#words-and-numbers)
- [Behaviour](#behaviour)
- [Code](#code)
- [What people say, and what they usually mean](#what-people-say-and-what-they-usually-mean)

## Look

| Sign | Why it hurts | Instead |
|---|---|---|
| An icon in a small tinted box beside every title | It repeats the word next to it, and every card looks the same | Remove it. Large, bold text does the job |
| Icons on everything: tabs, sub-pages, labels, each row | Nothing stands out when everything is marked | Keep icons for main menu items, familiar actions and things needing attention |
| Icons from several sets, or drawn by hand in different line widths | Looks unfinished, even to people who can't say why | One professional set, three sizes |
| Emoji used as icons | Different on every device, and rarely matches the tone | Words, or the icon set |
| Purple-to-blue gradient with no link to the brand | It is the default look of generated pages | Colours taken from the logo, each with a meaning |
| Everything white and grey with one accent | Reads as unfinished, above all on overview pages | Tinted zones, coloured status, one strong header |
| Many bright colours with no meaning | Urgent things don't stand out | Neutral by default. Colour marks a state or a place |
| Same rounded corners and soft shadow on every block | No order of importance | Two or three surfaces with different jobs |
| Titles about the same size as body text | The eye has no way in | A clear jump: for example 14px body, 17px panel title, 26 to 30px page title |
| Large blank white areas | Looks forgotten | Use less space, or a quiet texture inside the panel |
| A pattern across the whole page background | Cards cut it into broken pieces | Smooth background. Texture inside cards only |

## Layout

| Sign | Why it hurts | Instead |
|---|---|---|
| Three or four equal cards in a row, again and again | Says that everything matters the same | One large answer, then supporting facts |
| One panel per row down a very long page | Endless scrolling, no overview | Two to four titled parts, with a small bar to jump between them |
| The same facts in several places | Numbers that disagree, wasted space | One place for each fact |
| A dashboard with no actions | People look and leave | Every number opens the list behind it |
| A marketing-style hero on a working page | Pushes the work below the first screen | A low header with the title, main button and key figures |
| Everything centred | Hard to scan | Left-aligned text, numbers aligned right |

## Words and numbers

| Sign | Instead |
|---|---|
| "Unlock", "seamless", "supercharge", "powerful insights" | Say what it does: "See who to call first" |
| Codes and system names on screen (`LEAD_SCORE_V2`) | Plain names, with the detail behind a link |
| Invented figures and testimonials | Real data, or a visible "Example" label |
| Impossible changes such as "+41030%" or "0.3000000000000007" | Round, cap, or say "up from 2 to 40" |
| "No data" | What belongs here, and the button that adds it |
| Buttons called "Submit", "OK", "Click here" | The action: "Add lead", "Send message" |

## Behaviour

| Sign | Instead |
|---|---|
| Things move when you click them, such as a menu that closes one section while opening another | What was clicked stays under the pointer |
| Hover effects and movement on every card | Movement only where it explains a change |
| Buttons that do nothing | Make it work on screen, or leave it out |
| Closing a form loses what was typed | Keep it, or warn first |
| Only the ideal state was designed | Empty, loading, error, long text |

## Code

| Sign | Instead |
|---|---|
| One enormous file, or files called `Component2` and `utils-new` | One folder per section, named as the menu names it |
| Colours and sizes typed into each component | Named values in one theme file |
| The same card written ten times | One shared component |
| Comments that repeat the code (`// set loading to true`) | Comments that say why |
| Unused files, unused packages, leftover test pages | Remove them before handing over |

## What people say, and what they usually mean

| They say | Look at first |
|---|---|
| "It looks AI-made", "cheap", "not professional" | Boxed icons, too many icons, default gradient, weak type |
| "Dull", "monotonous" | No colour with a job, all-grey surfaces |
| "Just structured, not designed" | Weak titles, parts not separated, nothing to land on |
| "Scattered", "messy" | Repeats, no grouping, no single question for the page |
| "Inconsistent" | Different backgrounds, title sizes or spacing between pages |
| "Too much", "crowded" | Icons, borders and labels that can go before any spacing changes |
| "Something feels off when I click" | Record positions before and after the click. Something jumps |

## Sources

- [Nielsen Norman Group on icons](https://www.nngroup.com/articles/icon-usability/): icons need a visible word beside them.
- [Linear's design refresh](https://linear.app/now/behind-the-latest-design-refresh): a product team that cut down its icons, their size and their coloured backgrounds.
- [Boxed icons](https://foundey.com/blog/ai-slop-icons) and [why AI-built apps look the same](https://mowgli.ai/blog/why-ai-built-apps-look-the-same): design blogs, so opinion.
