# Website redesign: a guide and a Claude skill

How to take a website that works but looks generic or AI-made, and give it a clear design, good user experience and code that others can take over. It comes from redesigning a large business app of more than 170 pages, and it is written for any website.

## Install it

**Without a terminal**

1. On this GitHub page, choose **Code**, then **Download ZIP**, and unzip it.
2. Rename the folder to `website-redesign`.
3. Move it into the `.claude/skills` folder in your home folder. Create `skills` if it isn't there. On a Mac, `.claude` is hidden: in Finder, choose **Go**, then **Go to Folder**, and type `~/.claude`.

**With Git:** copy this page's address from the **Code** button and use it here:

```bash
git clone PASTE-THE-ADDRESS-HERE ~/.claude/skills/website-redesign
```

Start a new Claude Code session, and the skill is there. To use it in one project only, put the folder in that project's `.claude/skills` instead.

## Use it with Claude

Ask in your own words, for example:

- "This landing page looks AI-made. Fix it."
- "Tell me what is wrong with this dashboard. Don't change anything yet."
- "Clean up this frontend code and write a README so I can hand it over."

Claude picks the skill by itself. In Claude Code you can also type `/website-redesign`.

Three things help: a screenshot of a design you like, what must not change, and whether you want the design only or working features too.

## Read it yourself

| If you want to | Read |
|---|---|
| See the whole method | [SKILL.md](SKILL.md) |
| Find out why a site looks generic | [What makes a site look AI-made](references/ai-look-checklist.md) |
| Choose colours, type, icons and themes | [The design system](references/design-system.md) |
| Design a menu, dashboard, list or form | [Patterns for each kind of page](references/ux-patterns.md) |
| Organise and document the code | [Organising the code](references/code-structure.md) |
| Test and hand over | [Checking and handing over](references/checks-and-handover.md) |

## The method in six steps

1. **Find the flaws.** Look, count, compare with good products, and write down what is wrong and what will change.
2. **Set the system.** Decide what each colour means, the text sizes, the icon rules and the shared pieces. Try them on one page.
3. **Design each page** around the one question it answers.
4. **Repeat** with the same pieces, section by section.
5. **Check** every page, in every size and theme.
6. **Organise the code:** folders named like the menu, a header on each file, a README and a code map.

## The tools

The two `.mjs` scripts need Node.js 22 or newer, and nothing has to be installed.

| Tool | What it does | How to run it |
|---|---|---|
| [audit-page.js](scripts/audit-page.js) | Counts icons, text sizes, weak contrast, small buttons and more on the open page | Paste it into the browser console |
| [code-map.mjs](scripts/code-map.mjs) | Lists every section, file and component | `node code-map.mjs --root path/to/project` |
| [check-handover.mjs](scripts/check-handover.mjs) | Looks for keys, private details, leftovers and broken links | `node check-handover.mjs path/to/folder` |

They only point to places to look. Whether a design is good still needs a person.

To start a new project, copy [tokens.css](assets/tokens.css) (a theme, light and dark) and [README-template.md](assets/README-template.md).

## Change it

Everything is plain text. When a project teaches you something new, add it to the matching file in `references/`, with the reason. Then the next project starts from there.
