# Owner decisions

The one canonical record of what the owner (name OPEN) has decided. Brand and published figures appear on the site **only** if they are confirmed here. The owner works only on WhatsApp; the user talks to him and relays his answers.

Rules:
- Copy the owner's words verbatim (Hebrew is fine) and note the source (date, call or WhatsApp message, relayed by the user).
- When the user relays an owner decision in chat, act on it **and** add it here at that moment as `per user, pending owner confirmation`.
- When this file and a chat claim disagree, raise the conflict immediately and don't pick one silently.
- Never delete an entry. Supersede it with a new dated row.

## Decisions

| Date | Topic | Decision (verbatim) | Source | Status |
|---|---|---|---|---|
| 2026-12-17 | Site language | Hebrew only, no English | per user, chat | pending owner confirmation |
| 2026-12-17 | Customers | Supplies Israeli car dealers (B2B) | per user, chat | pending owner confirmation |
| 2026-12-17 | Brand | No brand yet; brand work on hold | per user, chat | pending owner confirmation |
| 2026-12-17 | Domain | Proposed uscarexports.com (.com only). Not approved, not bought | per user, chat | pending owner decision |
| 2026-12-17 | Visual design | Direction A, "navy trust": navy `#0B2545`, blue buttons `#1D4ED8`, light only; font IBM Plex Sans Hebrew. Chosen from three directions (A navy, B warm neutral + orange, C monochrome + yellow). No dark mode; no stock photos, owner-photo slots instead (DESIGN.md) | per user, chat | pending owner confirmation |

## Owner content (verbatim)

| ID | Topic | Text | Source |
|---|---|---|---|
| DRAFT_1 | Hero | "רכבים מארה״ב לסוחרי רכב בישראל." / "מחפשים דגם מסוים או כמה רכבים למגרש? ספרו לנו מה אתם צריכים ונחזור אליכם עם הצעה." | Draft by agent, 2026-12-17. Pending owner |
| DRAFT_2 | How it works (4 steps) | שולחים פנייה → מקבלים הצעה → רכישה → שילוח לישראל (see `seed/seed.json`, block `how`). Shown with "(טיוטה, ממתין לבעלים)" | Draft by agent, 2026-12-17. Pending owner (questions 7–8) |
| DRAFT_3 | FAQ | Five questions; every answer reads "ממתין לתשובת הבעלים." | Draft by agent, 2026-12-17. Answers: owner |
| DRAFT_4 | Site title / wordmark | "US Car Exports" (from the proposed domain) | Placeholder. Pending owner (question 1) |
| DRAFT_1b | Hero (supersedes DRAFT_1) | Eyebrow "רכש רכבים בארה״ב · לסוחרי רכב בישראל" / "רכבים מארה״ב, לפי ההזמנה של הסוחר." / "ספרו לנו איזה דגם, כמה יחידות ובאיזה תקציב. נבדוק מה זמין בארה״ב ונחזור אליכם עם הצעה מסודרת." | Draft by agent, 2026-12-17 (redesign). Pending owner |
| DRAFT_2b | How it works headline (supersedes DRAFT_2's headline; steps unchanged) | "ארבעה שלבים, מהפנייה ועד הרכב." Shown with "(טיוטה, ממתין לבעלים)" | Draft by agent, 2026-12-17. Pending owner |
| DRAFT_5 | Why source from the US (new section `#why`) | "ספק אחד בארה״ב שעובד לפי הבקשה שלכם." Three cards: "מחפשים בשבילכם" (אתם אומרים איזה רכב צריך למגרש. אנחנו מחפשים אותו בארה״ב.), "הצעה לפני כל רכישה" (שום רכב לא נקנה לפני שקיבלתם הצעה ואישרתם אותה.), "איש קשר אחד" (מדברים עם אותו אדם מהפנייה הראשונה ועד שהרכב יוצא לישראל.). Shown with "(טיוטה, ממתין לבעלים)". Describes process only: no figures, years, prices, times or licenses | Draft by agent, 2026-12-17. Pending owner: he must confirm each card is true |
| DRAFT_6 | Owner slots on the page | Hero photo slot "משבצת לתמונה של הבעלים: רכב אמיתי שנרכש, נמל או מגרש"; footer "שם העסק ופרטי קשר: ממתינים לבעלים" | Agent, 2026-12-17. Filled when the owner sends a photo and confirms public contact details |

## Waiting on the owner

See `OWNER-QUESTIONS.txt` for the full list.

| Item | Asked (date) | Shown on site as |
|---|---|---|
| Business name for the header | | Placeholder wordmark, marked owner slot |
| Confirm the visual direction (navy trust) | | Built as direction A |
| A real photo for the hero (car he bought, port or lot) | | Hero owner slot |
| Whether the three "why" cards are true for his business | | Draft, marked "(טיוטה, ממתין לבעלים)" |
| How it works (steps, what he handles) | | Owner slot |
| FAQ answers | | Owner slot |
| Form fields he needs to quote | | Provisional fields from PROJECT.md |
| Where inquiries are sent | | n/a until milestone 2 |
