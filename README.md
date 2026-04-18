# Portfolio Website

A responsive single-page portfolio built with React.js and CSS3. UI layout designed in Figma before development. Deployed on Vercel.

## Features
- Fully responsive — mobile hamburger menu included
- Smooth scroll navigation between sections
- Reusable React components for every section
- SEO-friendly meta tags
- Optimised load performance (no external dependencies beyond React)

## Sections
- **Hero** — Name, role, and call-to-action buttons
- **About** — Bio, background, and social links
- **Skills** — Grouped skill tags (Frontend, Backend, Database, Tools)
- **Projects** — Cards linking to GitHub repos and live demos
- **Contact** — Email CTA and social links
- **Footer**

## Project Structure
```
portfolio/
├── public/index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Skills.js
│   │   ├── Projects.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── App.js
│   ├── App.css
│   └── index.js
└── package.json
```

## Getting Started
```bash
npm install
npm start
```

## Deployment (Vercel)
```bash
npm run build
# then drag the /build folder to vercel.com, or use the Vercel CLI
```

## Tech Stack
- **React.js** — Component-based UI
- **CSS3** — Custom properties, Grid, Flexbox
- **Figma** — UI designed before coding
- **Vercel** — Hosting & deployment
