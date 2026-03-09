# Exam Seating Arrangement Planner

A web-based tool to generate conflict-free seating plans for examinations. It ensures no two horizontally adjacent students share the same subject, making it ideal for colleges and universities managing multi-department exams.

## Features

- **Multi-Department Support** — Add multiple departments, semesters, and subjects with roll number ranges.
- **Flexible Classroom Setup** — Define classrooms with custom row and column configurations.
- **Smart Seating Algorithm** — Automatically assigns seats so that no two horizontally adjacent students have the same subject. Includes conflict detection and resolution via local swaps.
- **Capacity Validation** — Real-time check to ensure total seats meet or exceed total students before generating the plan.
- **Color-Coded Output** — Each subject is assigned a distinct color in the generated seating grid for easy identification.
- **Print-Ready** — One-click printing of the seating plan with print-optimized styles.
- **Step-by-Step Wizard** — Guided 3-step workflow: Departments → Classrooms → Seating Plan.

## How to Use

1. **Step 1 — Add Departments & Subjects**  
   Enter department name, semester, subject name/code, student count, and roll number details. Add as many subject groups as needed.

2. **Step 2 — Add Classrooms**  
   Define each classroom by name, number of rows, and seats per row. The app shows a live capacity summary.

3. **Step 3 — Generate & Print**  
   Click "Generate Seating Plan" to produce the arrangement. Review the color-coded seating grids and print directly from the browser.

## Tech Stack

- **HTML5** — Page structure and form inputs
- **CSS3** — Responsive styling, step indicators, color-coded seat grids, print styles
- **Vanilla JavaScript** — Application logic, seating algorithm, DOM manipulation

## Getting Started

No build tools or dependencies required. Simply open `index.html` in a browser:

```bash
# Clone the repository
git clone https://github.com/Argonebee/Seating-Plan-Arrangement.git

# Open in browser
cd Seating-Plan-Arrangement
start index.html   # Windows
open index.html     # macOS
xdg-open index.html # Linux
```

## Project Structure

```
├── index.html   # Main HTML page with the 3-step wizard UI
├── styles.css   # All styling including responsive and print layouts
├── app.js       # Application state, seating algorithm, and DOM logic
└── README.md
```

## Algorithm Overview

The seating algorithm fills each classroom column-by-column, assigning students from the same subject to a single column. It alternates subjects across adjacent columns to prevent horizontal conflicts. If conflicts remain, a local-swap resolution pass detects and fixes them.

## License

© 2026 Exam Seating Arrangement Planner
