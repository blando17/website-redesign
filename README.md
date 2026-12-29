# WEBSITE REDESIGN
### A guide & Claude Code skill

> **From generic interfaces to intentional design.**

A practical methodology for transforming functional but visually generic websites into polished, user-friendly products with maintainable code.

Developed through the redesign of a large business application spanning **170+ pages**, this guide provides a repeatable approach that works for any website.

---

## 01 / INSTALLATION

Choose your preferred installation method.

### Without a terminal

1. On this GitHub page, select **Code → Download ZIP**.
2. Extract the downloaded archive.
3. Rename the folder to `website-redesign`.
4. Move it into the `.claude/skills` directory in your home folder. Create `skills` if it doesn't exist.

**macOS:** The `.claude` folder is hidden. Open Finder → Go → Go to Folder and enter:

```bash
~/.claude
```

### With Git

Copy the repository address from the **Code** button and run:

```bash
git clone PASTE-THE-ADDRESS-HERE ~/.claude/skills/website-redesign
```

Start a new Claude Code session. The skill is now available.

*For project-specific use, place the folder inside that project's `.claude/skills` directory instead.*

---

## 02 / USING THE SKILL

Describe what you want in natural language. Claude automatically identifies when to use the skill.

**Example prompts**

```text
"This landing page looks AI-made. Fix it."

"Tell me what is wrong with this dashboard.
Don't change anything yet."

"Clean up this frontend code and write a
README so I can hand it over."
```

You can also invoke it directly:

```bash
/website-redesign
```

### Better inputs. Better results.

Three things help guide the redesign:

- **Reference** — A screenshot of a design you like.
- **Constraints** — What must not change.
- **Scope** — Design only or design with working features.

---

## 03 / THE DOCUMENTATION

Explore the individual resources to understand each part of the methodology.

| OBJECTIVE | RESOURCE |
|:--|:--|
| Understand the complete method | [`SKILL.md`](SKILL.md) |
| Identify generic, AI-looking design | [`AI Look Checklist`](references/ai-look-checklist.md) |
| Define colours, typography, icons and themes | [`Design System`](references/design-system.md) |
| Design menus, dashboards, lists and forms | [`UX Patterns`](references/ux-patterns.md) |
| Organise and document frontend code | [`Code Structure`](references/code-structure.md) |
| Test and prepare for handover | [`Checks & Handover`](references/checks-and-handover.md) |

---

## 04 / THE SIX-STEP METHOD

A systematic approach to redesigning and maintaining websites.

**01 — AUDIT**

Find the flaws. Look, count, compare with good products, and document what is wrong and what will change.

**02 — ESTABLISH THE SYSTEM**

Define colour semantics, typography sizes, icon rules and reusable components. Test the system on one page.

**03 — DESIGN**

Design each page around the one question it answers.

**04 — REPEAT**

Apply the same design language and reusable components section by section.

**05 — VALIDATE**

Check every page across different screen sizes and themes.

**06 — HAND OVER**

Organise folders around the navigation menu, add a header to each file, and prepare a README and code map.

---

## 05 / DEVELOPER TOOLS

The `.mjs` scripts require **Node.js 22 or newer**. No additional installation is required.

| TOOL | DESCRIPTION | EXECUTION |
|:--|:--|:--|
| [`audit-page.js`](scripts/audit-page.js) | Counts icons, text sizes, weak contrast, small buttons and more on the open page. | Paste into browser console |
| [`code-map.mjs`](scripts/code-map.mjs) | Lists every section, file and component. | `node code-map.mjs --root path/to/project` |
| [`check-handover.mjs`](scripts/check-handover.mjs) | Looks for keys, private details, leftovers and broken links. | `node check-handover.mjs path/to/folder` |

*These tools identify areas that need attention. Whether a design is good still requires human judgment.*

### Starter assets

For new projects, two reusable resources are included:

- [`tokens.css`](assets/tokens.css) — A theme with light and dark modes.
- [`README-template.md`](assets/README-template.md) — A reusable README template.

---

## 06 / EVOLUTION

Everything is plain text and designed to evolve.

When a project teaches you something new:

1. Find the relevant file inside `references/`.
2. Add the new learning to the appropriate file.
3. Document the reason behind the change.

Every project should make the next project better.

---

<div align="center">

### DESIGN WITH INTENTION.
### BUILD WITH CLARITY.

*Less visual noise. Better experiences. Maintainable code.*

</div>
