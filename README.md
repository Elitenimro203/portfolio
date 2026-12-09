# LOYI Peniel — Developer Portfolio

A personal developer portfolio showcasing my background, technical skills, and software development projects.

## 🖥️ Portfolio Preview

![Portfolio homepage preview](./portfolio-preview.jpeg)

**Live website:** [View my portfolio](https://portfolio-chi-self-5jgodftr6m.vercel.app/)

🌐 **Live Website:** [View My Portfolio](https://portfolio-chi-self-5jgodftr6m.vercel.app/)

## ✨ Overview

This project is my personal portfolio, designed to present my work, development journey, and interests in software engineering, data, and artificial intelligence.

Built with Next.js and TypeScript, it combines a responsive interface, interactive animations, and dedicated pages for individual projects.

The portfolio is designed to make my work accessible across desktop and mobile devices while keeping the codebase modular and maintainable.

## 🚀 Features

- **Responsive Design** — Layouts adapted to desktop, tablet, and mobile screens.
- **Dark and Light Themes** — Switch between visual themes.
- **Purposeful Motion Design** — Each animation explains something: a vision-style detection frame on the portrait, a scroll-driven Data → Model → Product pipeline, animated project illustrations, a journey thread drawn as you read. Fully respects `prefers-reduced-motion`.
- **French & English** — `/` (FR) and `/en` (EN), with `hreflang` alternates.
- **Project Showcase** — Structured project cards with dedicated detail pages.
- **Centralized Project Data** — Project information managed separately from UI components.
- **Modern Navigation** — Responsive navigation for different screen sizes.
- **Deployment** — Published online using Vercel.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Application framework and routing |
| TypeScript | Type-safe development |
| Tailwind CSS v4 | Styling and responsive layouts |
| Motion | Animations and interactions |
| Lucide React | Icons |

## 📂 Project Structure

```text
portfolio/
├── app/                    # Routes, layouts and global styles
├── components/             # Portfolio UI and interactive components
├── components/site/        # Header, hero, pipeline, work, studio, journey, contact
├── data/
│   ├── projects.ts         # Projects (FR + EN), metrics, role, links
│   ├── journey.ts          # Timeline + pipeline skills
│   └── studio.ts           # Web redesign concepts
├── lib/i18n.ts             # All interface copy, FR + EN
├── public/
│   └── images/             # Portrait and project assets
├── package.json
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js 20.9 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Elitenimro203/portfolio.git
cd portfolio
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

To build the application for production:

```bash
npm run build
```

## ✍️ Filling in project details

Each project in `data/projects.ts` has `role`, `metrics`, `learned` and `screenshots` fields, in French (`fr`) and English (`en`). They are empty on purpose: nothing is invented. In development (`npm run dev`), each project page shows a dashed note listing what is still missing; it never appears in production.

## 🧭 Project Organization

Project information is maintained in `data/projects.ts`, making it easier to update descriptions, technologies, roles, and other project details without restructuring the UI.

Individual project pages use dynamic routing under `app/projets/[slug]/`, allowing each project to have its own dedicated page.

## 🎯 Goals & Learning

This project is part of my journey toward building modern, maintainable web applications. It allows me to practice:

- Component-based architecture
- TypeScript and Next.js App Router
- Responsive interface development
- Interactive UI design
- Project organization and maintainability
- Deployment and production builds

## 🔮 Future Improvements

- Enrich project pages with screenshots and detailed case studies.
- Document my contributions and lessons learned for each project.
- Continue improving accessibility, performance, and user experience.

## 👤 Author

**LOYI Peniel — Cypher T-203**

Software engineering student interested in software development, data, and artificial intelligence.

🌐 [Portfolio](https://portfolio-chi-self-5jgodftr6m.vercel.app/)  
💻 [GitHub Profile](https://github.com/Elitenimro203)

---

*Building, learning, and improving — one project at a time.*

## 📄 License & Copyright

Copyright © 2026 LOYI Peniel.

All rights reserved.

This repository is publicly available for viewing and evaluation purposes. No permission is granted to reproduce, redistribute, modify, or use this code in other projects without prior written permission from the copyright holder, except where permitted by applicable law or third-party licenses.
