# Personal Portfolio Website

A responsive single-page portfolio built with **React 19**, **Vite** and **Tailwind CSS v4**. It showcases skills, experience and personal projects, with smooth animations and a email contact form.

**Live site:** <https://www.chittaranjansaha.com/>

## Features

- **Responsive design** for mobile, tablet and desktop
- **Animated home section** with a typewriter name effect and a project image slider
- **Skills, About and Experience** sections driven by plain data files
- **Project portfolio** with live demo and source code links
- **Resume download** button
- **Contact form** that sends email through [EmailJS](https://www.emailjs.com/), with toast notifications
- Smooth animations powered by **Framer Motion**

## Tech Stack

| Category   | Tools                                        |
| ---------- | -------------------------------------------- |
| Framework  | React 19, Vite 6                             |
| Styling    | Tailwind CSS 4 (`@tailwindcss/vite`)         |
| Animation  | Framer Motion                                |
| Icons      | lucide-react, react-icons                    |
| Email      | @emailjs/browser                             |
| UI feedback| react-toastify                               |
| Linting    | ESLint 9 (react-hooks, react-refresh plugins)|

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm

### Installation

```bash
npm install
npm run dev
```

The dev server starts at <http://localhost:5173>.

### Scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the Vite dev server           |
| `npm run build`   | Build for production into `dist/`   |
| `npm run preview` | Preview the production build        |
| `npm run lint`    | Run ESLint across the project       |

## Project Structure

```text
my-app/
├── public/
│   └── assets/                 # Images, banners, project screenshots, resume.pdf
├── src/
│   ├── components/
│   │   ├── layout/             # Navbar, AvatarButton, Footer
│   │   ├── home/               # Home, ImageSlider, SkillsMarquee, ResumeDownloadButton
│   │   ├── skills/             # Skills
│   │   ├── about/              # About, AboutCard
│   │   ├── experience/         # Experience, AnimatedCard
│   │   ├── projects/           # Projects
│   │   ├── contact/            # Contact
│   │   ├── quote/              # Quote
│   │   └── shared/             # Components used by more than one section (InfoCard)
│   ├── config/
│   │   └── emailjs.js          # EmailJS service, template and public key
│   ├── data/                   # Content: home, about, skills, experiences, projects, links
│   ├── hooks/
│   │   └── useTypewriter.js    # Typing/deleting text animation hook
│   ├── App.jsx                 # Page layout and section order
│   ├── main.jsx                # App entry point
│   └── index.css               # Tailwind import and global styles
├── index.html
├── vite.config.js
└── eslint.config.js
```

## Updating Content

All site content lives in [`src/data/`](src/data/), so most updates need no component changes:

| File                | What it controls                                   |
| ------------------- | -------------------------------------------------- |
| `profile.js`        | Name, role, email, phone, photo, avatar key skills |
| `home.js`           | Home slider images, tech badges, key skills        |
| `about.js`          | About section text                                 |
| `skills.js`         | Skills section                                     |
| `experiences.js`    | Work experience timeline                           |
| `projects.js`       | Project cards (title, description, tech, links)    |
| `socialLinks.js`    | Social media links in the footer                   |
| `navigation.js`     | Navbar links and Login URL                         |

To replace the resume, overwrite `public/assets/resume.pdf`.

## Contact Form (EmailJS)

The contact form uses EmailJS. Set your own IDs in [`src/config/emailjs.js`](src/config/emailjs.js):

```js
export const EMAILJS_SERVICE_ID = 'your_service_id';
export const EMAILJS_TEMPLATE_ID = 'your_template_id';
export const EMAILJS_PUBLIC_KEY = 'your_public_key';
```

## Deployment

Run `npm run build` and deploy the generated `dist/` folder to any static host, such as Vercel, Netlify or Azure Static Web Apps.

## Reference Website

<https://yashkapure.netlify.app/#>
<https://v2.brittanychiang.com/>
<https://www.hostinger.in/tutorials/web-developer-portfolio>
<https://www.kelseyohalloran.com/about>

## Colour

Website background - bg-[#191f14]
Animated card background - bg-[#242e1c]
