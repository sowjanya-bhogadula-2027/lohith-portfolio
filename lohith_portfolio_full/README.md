# Lohith Sai Vishnu Bhogadula — AI & ML Engineer Portfolio

A modern, futuristic single-page portfolio built with **React 19 + Tailwind CSS + Framer Motion**.
This is a **complete, runnable project** — frontend only (the contact form is UI-only with a toast).

---

## ✅ Prerequisites

- **Node.js 18 or newer** — check with `node -v`
  Download: https://nodejs.org
- A package manager: **yarn** (recommended) or **npm**

---

## 🚀 Run it locally (3 steps)

Open a terminal **inside this folder** (the one containing `package.json`).

### Using yarn (recommended)
```bash
yarn install      # installs dependencies (first time only)
yarn start        # starts the dev server
```

### Using npm instead
```bash
npm install
npm start
```

Then open your browser at **http://localhost:3000**
The dev server has hot-reload — edits appear instantly.

---

## 🏗️ Build for production (optional)

```bash
yarn build        # or: npm run build
```
This creates an optimized static site in the `build/` folder.
You can host that folder on any static host (Netlify, Vercel, GitHub Pages, S3, etc.).

To preview the production build locally:
```bash
npx serve -s build
```

---

## ✏️ Customizing content

**All text, links, skills, projects, etc. live in ONE file:**
```
src/data/portfolio.js
```
Edit it to change:
- Name, title, intro, email, phone, location
- `linkedin` and `github` URLs (GitHub is currently a placeholder `"#"`)
- `heroImage` (profile photo URL) and `resumeUrl`
- Skills, experience, education, projects, services

> Tip: To use a **local** photo/resume instead of a URL, put the file in the
> `public/` folder (e.g. `public/profile.jpg`) and set
> `heroImage: "/profile.jpg"` in `portfolio.js`.

---

## 📁 Project structure
```
package.json            # dependencies + scripts
craco.config.js         # enables the "@/" import alias (= ./src)
jsconfig.json           # editor support for the "@/" alias
tailwind.config.js      # theme colors (ink/neon), fonts, animations
postcss.config.js
public/index.html       # page shell + SEO meta tags
src/
  index.js              # React entry point
  App.js                # composes all sections + loader + toaster
  index.css             # Google Fonts + theme utility classes
  App.css
  data/portfolio.js     # ⭐ ALL CONTENT — edit here
  components/
    Navbar.jsx  Hero.jsx  About.jsx  Education.jsx  Experience.jsx
    Skills.jsx  Services.jsx  Projects.jsx  Contact.jsx  Footer.jsx
    Loader.jsx  ParticleField.jsx  SectionHeading.jsx
```

---

## 🧰 Troubleshooting

- **`command not found: yarn`** → install it with `npm install -g yarn`, or just use the npm commands above.
- **Port 3000 already in use** → run `PORT=3001 yarn start` (Mac/Linux) or set the PORT env var on Windows.
- **Blank page / module errors** → delete `node_modules` and `yarn.lock`, then run `yarn install` again.
- **Fonts/images not loading** → these load from the internet (Google Fonts, Unsplash, hosted profile image), so an internet connection is required the first time.

---

## ℹ️ Notes
- Frontend only — there is **no backend**. The contact form just shows a success/error toast.
- Built and tested with Node 18+, React 19, react-scripts 5 (via craco).
