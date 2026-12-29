# Patterns for each kind of page

## Contents

- [Every page](#every-page)
- [Menu](#menu)
- [Dashboard](#dashboard)
- [Lists and tables](#lists-and-tables)
- [Forms and pop-ups](#forms-and-pop-ups)
- [One record](#one-record)
- [Messages and tickets](#messages-and-tickets)
- [Settings](#settings)
- [AI features](#ai-features)
- [Marketing pages](#marketing-pages)
- [Phone](#phone)
- [Words](#words)

## Every page

One question, one main button, the answer in the first screen. If you can't say the question in a sentence, the page is probably two pages.

## Menu

- A long menu on the left is fine when names are specific. Specific names beat a few vague categories ([Nielsen Norman Group](https://www.nngroup.com/articles/vertical-nav/)).
- Daily work first, setup last. Group under short headings, with two levels of pages at most.
- Main items have an icon. Sub-pages are words.
- Show where you are twice: the section and the page.
- **What is clicked never moves.** Don't close other sections when one opens, and don't scroll for the person. To test it, record the row's position before and after each click.
- Clicking an open section's name closes it, as its arrow does.
- Above about 30 pages, add "Find a page". Let it know other words for the same thing.
- A narrow menu needs a small word under each icon, or full names on hover *and* on keyboard focus.
- Work waiting is a number badge, not a dot.

## Dashboard

Three parts work well: **what needs me now**, **how the work is going**, **results**.

- The first screen answers "What should I do first?".
- Every number opens the list behind it, filtered to match. The list's count must equal the number, so both use one rule in the code.
- A period selector says what it changes. Current totals don't change with a period, so keep them apart.
- Changes read as words: "18.5%, up 11.8 points". Handle a previous value of zero.
- Merge lookalikes: two alert panels become one, two task counts become one.
- Leave out test and demo records, and say so.

## Lists and tables

- Coloured count cards on top work as filters: "Late 12", "Unassigned 3".
- Search, filters, sort and page live in the address, so Back and sharing work.
- Left-align text, right-align numbers, keep the name column in view.
- Plain names that underline on hover. Bold underlined names in every row are noise.
- A row opens beside the list, with a link to the full page, so people don't lose their place.
- Actions for many rows appear only after selecting some.
- "0 results" says which filter to remove.
- Offer undo instead of "Are you sure?" where you can. Keep the question for what can't be undone.

## Forms and pop-ups

- Ask for what is needed now. Fill in the rest by default, and put it under "More details".
- Labels stay visible above the field. Mark the optional fields.
- Pick a known person or company instead of retyping them.
- Errors appear beside the field, in words that say what to do. Put the cursor there.
- Keep what was typed if the form closes by accident.
- The button names the action, and the result says what happened, with a link to the new item.
- Pop-ups close with Escape, return focus to where it was, and never open from another pop-up.

## One record

Name, status and the next action on top. Then what happened (newest first) and the details. Hide empty fields behind "Add details".

## Messages and tickets

- Three areas: the list, the conversation, who it is with. On a phone, one at a time.
- Sort by who has waited longest, not by newest.
- Say whether something was really sent. In a prototype: "Saved, not sent".
- An internal note must look clearly different from a reply.

## Settings

- Group by what people want to do, not by how the system is built. Add search if there are many.
- Show the current value beside each name, so people needn't open it to check.
- Show the effect before saving, with a small preview for colours and names.
- For a problem with a connection, say what is wrong and what to do.

## AI features

- Say what it is based on, and let people see how a figure was worked out.
- Figures come from a query, never from the model's own arithmetic. The model may choose the words or the query.
- Common questions deserve fixed, tested answers: faster, free and never wrong in a new way.
- Say plainly when it doesn't know, and offer what it can answer.
- Decide what happens when the AI service fails, before it does.
- Keep personal details out of what is sent to the service, and keep keys on the server.

## Marketing pages

Different job: explain and persuade. What it is, for whom, proof, next step. Use real screenshots instead of abstract shapes, one distinctive title font, real quotes only, and vary the layout so the page isn't a stack of three-card rows.

## Phone

- Test at 375 to 390px, not only by narrowing the window.
- Buttons and rows are at least 44px high.
- Nothing depends on hover. If an action shows on hover on a laptop, show it always on touch.
- Wide tables become cards, or scroll inside their own area. The page itself never scrolls sideways.

## Words

- Use the words of the people who use it. Name things the same everywhere.
- Short sentences, and no internal codes.
- "Late by 3 days" beats "Overdue: true".
- Label examples as examples.
