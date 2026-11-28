# HackTrack — Hackathon Tracker Dashboard

A hand-coded, responsive Hackathon Tracker web interface built exclusively with pure **HTML5** and **CSS3** (zero JavaScript).

## 🎨 Figma Wireframe
- **Figma Design Link:** [Hackathon Tracker Dashboard – Wireframe](https://www.figma.com/design/APAEN7gJPIgKhZF68bI2fy/Hackathon-Tracker-Dashboard-%E2%80%93-Wireframe?m=auto&t=rjeK4FhZqFvJnfD9-6)
- **Included Wireframe Views:**
  - `Dashboard – Desktop` (1440 × 1024)
  - `Add Hackathon – Form` (Modal blueprint)
  - `Dashboard – Mobile` (390 × 960)

## Overview & Architecture
- **Pure Hand-Coded HTML & CSS**: 100% markup and stylesheet implementation without any JavaScript runtime dependencies or libraries.
- **Wireframe Design System**: Faithful monochrome zinc color tokens (`#f4f4f5` background, `#ffffff` cards, `#d4d4d8` borders, `#27272a` primary actions, and `Inter` typography).
- **Desktop Dashboard Layout**: Fixed sidebar navigation, live stat cards (`Total Tracked`, `Upcoming`, `In Progress`, `Submitted`), table view with filter chips, date-tiled upcoming deadlines, and an SVG donut chart status breakdown.
- **Pure CSS Interactive Modal**: The `Add Hackathon` modal is triggered using pure CSS `:target` via anchor links (`#add-hackathon-modal`), enabling opening and closing without JavaScript.
- **Mobile Responsive Layout**: Breakpoint adaptions (`@media (max-width: 768px)`) matching the Figma mobile wireframe, with mobile top bar, full-width CTA, mobile card stream, and bottom tab bar.

## Project Files
- `index.html` — Hand-coded semantic HTML5 dashboard and modal structure
- `styles.css` — Hand-coded responsive CSS3 stylesheet and design tokens
- `Problem_Hunt_Assignment.md` — Problem discovery log & research report
