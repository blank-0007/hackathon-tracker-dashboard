# HackTrack — Hackathon Tracker Dashboard

A responsive Hackathon Tracker web application built from the **Hackathon Tracker Dashboard – Wireframe** Figma design (`Dashboard – Desktop`, `Add Hackathon – Form`, and `Dashboard – Mobile`).

## Features
- **Dashboard Overview**: Live stat cards (`Total Tracked`, `Upcoming`, `In Progress`, `Submitted`), `Upcoming Deadlines` timeline, and an interactive SVG `Status Breakdown` donut chart.
- **Filter, Search & Pagination**: Filter by status chips (`All`, `Upcoming`, `In Progress`, `Submitted`), search across hackathon names/platforms/modes, and paginate results.
- **Add / Edit Hackathon Modal**: Full form supporting Hackathon name, Platform, Mode, Registration & Submission deadlines, Team type & size, Status chips, Hackathon link, and Notes—persisted in `localStorage`.
- **Multi-View Navigation & Mobile Layout**: Sidebar navigation (`Dashboard`, `My Hackathons`, `Calendar`, `Teams`, `Saved`, `Settings`) with a responsive mobile card list and bottom navigation bar.

## Running Locally
Open `index.html` directly in any modern browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8080
```

## Project Files
- `index.html` — Application shell, views, and Add/Edit Hackathon modal
- `styles.css` — Wireframe design system and responsive desktop/mobile layout
- `app.js` — Client-side state, `localStorage` persistence, filtering, pagination, and SVG donut chart
- `wireframe.html` — Earlier low-fidelity wireframe blueprint
- `Problem_Hunt_Assignment.md` — Problem discovery report and user research
