# Wyrd Workspace: five apps, one home

Part 2 of the Wyrd frontend assignment. One app that holds Projects, Clients, Finance, Hiring and Sales, built from a small design system.

**Run it:** `python -m http.server 8000`, then open http://localhost:8000 (plain HTML, CSS and JavaScript, no build step).

## What is in it
- **Navigation:** a sidebar with Home, the five apps and the design system. The "Viewing as" selector shows each person only the apps they use. An Editor sees Projects and Clients (2 of 5), and opening any other app by URL shows a clear message instead of a broken page.
- **Design system** (`#/design-system`): colours, type scale, spacing and 8 components (button, input, status tag, table row, card, tabs, empty state, alert). All colours, sizes and spacing live in `css/tokens.css`, and every screen uses only those tokens and components.
- **Home:** everything due today or late across all five apps, split into **Waiting on us** and **Waiting on client**, oldest first, with a count per app.
- **Before the client call** (`#/clients`, then pick a client): the client's last message and the two waiting counts sit at the top. Below them is every open item from Projects, Finance, Sales and Hiring for that client.
- **List screens** for each app, using the same table and tags.

## Decisions
- "Waiting on us" and "Waiting on client" are the same two tags on every screen, with text labels and different colours, so the meaning never depends on colour alone.
- Items are sorted by how late they are, so the thing to do first is on top.
- Sample data is invented and lives in `js/data.js`.
- Light theme only for this part, because the brief did not ask for dark.
- The sample data's "today" is fixed at 18 December 2026 (`TODAY` in `js/data.js`), so every reviewer sees the same numbers.
- Items that are about a message show "Xd waiting" instead of "Xd late", because nobody missed a deadline there.

## AI use
I used Claude to plan the structure and write the HTML, CSS and JavaScript, one step at a time. I ran each step locally, checked it in the browser and phone view, and committed after each step.
