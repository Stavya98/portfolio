# Stavya — AI Engineer Portfolio

Premium dark-mode portfolio website built with HTML, Tailwind CSS & Vanilla JavaScript.

---

## 🚀 Quick Start

1. Open `index.html` in any browser — no build step required.
2. Deploy directly on Vercel by dragging the `portfolio/` folder.

---

## 📁 File Structure

```
portfolio/
├── index.html              ← Main HTML (all sections)
├── style.css               ← Custom styles, glass morphism, animations
├── script.js               ← All JS: cursor, particles, counters, easter eggs
└── assets/
    ├── profile.jpg         ← ⚠️ ADD YOUR PHOTO HERE (square, min 400×400px)
    ├── resume.pdf          ← ⚠️ ADD YOUR RESUME HERE
    ├── certificates/
    │   ├── aws.jpg         ← AWS Cloud Practitioner certificate image
    │   ├── ibm.jpg         ← IBM AI/ML certificate image
    │   ├── tableau.jpg     ← Tableau certificate image
    │   ├── google.jpg      ← Google AI/ML certificate image
    │   └── mern.jpg        ← Infosys MERN certificate image
    ├── project-images/     ← Optional: add project screenshots
    │   └── *.jpg
    └── icons/              ← Optional: custom tech icons
```

---

## ✅ Checklist Before Going Live

- [ ] Replace `assets/profile.jpg` with your actual photo
- [ ] Replace `assets/resume.pdf` with your actual resume
- [ ] Add certificate images to `assets/certificates/`
- [ ] Update social links in `index.html` (search for `href="https://github.com/"` etc.)
- [ ] Update email address (search for `Stavya@example.com`)
- [ ] Update LinkedIn URL
- [ ] Update GitHub URL

---

## ✨ Features

| Feature | Details |
|---|---|
| Custom cursor | Glow cursor with ring, expands on hover |
| Particles | Canvas-based connected particle system |
| Typing animation | Role titles auto-rotate |
| Scroll progress | Purple gradient bar at top |
| Reveal animations | Elements slide in on scroll |
| Animated counters | Stats count up when in view |
| Project filter | Filter by AI / ML / GenAI / Data / Web |
| Project search | Live search across all projects |
| 3D tilt cards | Project cards tilt on mousemove |
| Magnetic buttons | Buttons follow cursor magnetically |
| Cert modal | Click certificates to view full size |
| Live clock | IST clock in hero card |
| Back to top | Floating button appears on scroll |
| Keyboard shortcut | Press `G` to jump to Projects |
| Konami Easter Egg | ↑↑↓↓←→←→BA for a surprise |
| Aurora background | Animated blob gradient in hero |
| Mouse trail | Purple particle trail on desktop |
| Glass morphism | Frosted glass cards throughout |
| Noise texture | Subtle film grain overlay |
| Responsive | Works on mobile, tablet, desktop |

---

## 🎨 Customization

### Colors
Edit `tailwind.config` in `index.html`:
- `purple.glow` — main accent (#7c3aed)
- `blue.electric` — secondary accent (#3b82f6)
- `navy.900` — background (#050714)

### Adding Projects
Copy a project card block in `index.html`, update:
- `data-tags=""` — space-separated tags: `ai`, `ml`, `genai`, `data`, `web`
- The gradient background
- Title, description, tech stack tags

### Connecting GitHub API
In `script.js`, uncomment and set:
```js
const GITHUB_USERNAME = 'your-username';
```

---

## 🌐 Deploy to Vercel

1. Push the `portfolio/` folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import the repo — Vercel auto-detects static HTML
4. Deploy → Done!

Or drag & drop the folder at vercel.com/new.

---

Made with ❤️ — HTML · Tailwind CSS · Vanilla JavaScript
