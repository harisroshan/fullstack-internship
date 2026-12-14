# Responsive Internship Board

A beginner-friendly, responsive internship listing interface built with **HTML, CSS and vanilla JavaScript**. No front-end framework is used.

## Features

- Responsive layouts for mobile, tablet and desktop.
- Internship cards generated from reusable JSON data.
- Search by internship title, company, domain, description or skill.
- Filter by domain and work type (Remote, Hybrid and On-site).
- Live result count and results summary.
- Empty state when no listings match the selected filters.
- Error state and retry button if the JSON data cannot be loaded.
- Accessible form labels, semantic landmarks, skip link, keyboard-operable controls and visible focus styles.
- Internship detail dialog with skills and opportunity information.
- Reduced-motion preference support.

## Project structure

```text
Responsive-Internship-Board/
├── index.html
├── style.css
├── script.js
├── README.md
└── data/
    └── internships.json
```

## Run locally

The project loads `data/internships.json` using `fetch()`, so run it through a local web server rather than opening `index.html` directly as a `file://` page.

### Option 1: VS Code Live Server
1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### Option 2: Python local server
Open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Publish with GitHub Pages

1. Create a public GitHub repository.
2. Upload the contents of this project folder, keeping the `data` folder in the repository.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. Wait for the Pages deployment to finish and open the published site URL.

## Test checklist

- [ ] Search by internship title.
- [ ] Search by company name.
- [ ] Search by a skill.
- [ ] Filter by domain.
- [ ] Filter by work type.
- [ ] Combine search and filters.
- [ ] Confirm the no-results state appears for a search with no matches.
- [ ] Temporarily rename or move `data/internships.json` to check the error state, then restore it.
- [ ] Use Tab, Shift+Tab, Enter and Escape to test keyboard navigation and the details dialog.
- [ ] Check at 360px, 768px and a desktop width.
- [ ] Confirm the deployed website loads the JSON data and all cards.

## Data note

The included records are fictional sample data for demonstrating the interface. They are not verified real internship vacancies. Replace them with the official seed data supplied with your assignment if required, and do not present sample opportunities as real openings.

## Submission

Submit one public or view-only link to this repository or project page. Include the live GitHub Pages URL in this README after deployment.
