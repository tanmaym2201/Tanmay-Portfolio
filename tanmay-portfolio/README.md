# Tanmay Mishra — Personal Developer Portfolio

A sleek, responsive, mobile-first personal portfolio for **Tanmay Mishra**, an MCA student focused on Java and backend development.

## Overview

This is portfolio introduces Tanmay's education, current Java Development Internship, technical skills, projects, and contact information. It is built with semantic HTML, modern CSS, and vanilla JavaScript — with no frontend framework or build process.

> Update all placeholder contact details, repository URLs, resume information, and project links before publishing.

## Features

- Sticky glassmorphism navigation with responsive mobile menu
- Dark/light theme toggle with `localStorage` persistence
- Hero section with profile summary and resume preview
- Printable resume preview with browser **Print / Save as PDF**
- About section highlighting Java and backend development
- Responsive skills grid
- Project cards with interactive detail modals
- Project modals close using the close button, Escape key, or outside click
- Contact form with client-side validation and confirmation feedback
- Responsive layouts and reduced-motion support
- No framework, package manager, or build dependency

## Tech Stack

- **HTML5:** semantic page structure
- **CSS3:** custom properties, Flexbox, Grid, responsive media queries, glassmorphism
- **JavaScript ES6+:** DOM events, dialogs, validation, theme persistence, template literals
- **Fonts:** Google Fonts (DM Sans and Space Grotesk); system fallback is provided

## Folder Structure

```text
tanmay-portfolio/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run Locally

1. Download or clone this folder.
2. Open `index.html` in a modern browser.
3. Optional: use the VS Code Live Server extension for local development.

No `npm install` or compilation is required.

## Personal Details to Update Before Deployment

Search the files for these placeholders and replace them with verified details:

- `YOUR_EMAIL@example.com`
- `+91-XXXXXXXXXX`
- `YOUR_GITHUB_USERNAME`
- `YOUR_LINKEDIN_USERNAME`
- Add your actual `resume.pdf` in this folder.
- Verify the exact MCA/Bachelor's institution names, dates, internship tasks, and certifications.
- Add real repository and live demo URLs for each project.
- In `script.js`, remove any technologies/features you did not actually use. For example, keep POSIX Threads only if your C project uses pthreads.

The contact form currently validates in the browser and displays a confirmation. It does **not** send an email or store submissions. Connect Formspree, Web3Forms, or your own backend to receive messages.

## Deployment

### GitHub Pages

1. Push these four files to a GitHub repository.
2. Open **Settings → Pages**.
3. Select the deployment branch and root folder.
4. Save and wait for the published URL.

### Vercel

1. Import the GitHub repository into Vercel.
2. Select the project root.
3. Use no build command and no output directory (static site).
4. Deploy.

## Live Deployed URL

`https://your-live-portfolio-url.example`

## Screenshots

Add screenshots after deployment:

```text
screenshots/
├── desktop-home.png
├── mobile-home.png
└── projects-section.png
```

---

Made with HTML, CSS, and JavaScript by **Tanmay Mishra**.
