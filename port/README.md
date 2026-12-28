# Devasenapathi S — Personal Portfolio

A clean, responsive, zero-dependency personal portfolio built with semantic **HTML5**, **CSS3**, and **vanilla JavaScript** based directly on the resume of **Devasenapathi S** (B.Tech IT, IFET College of Engineering).

## What's Included

- **Light & Dark Mode** with automatic system preference detection and `localStorage` persistence.
- **Interactive Skill Filter** (`Languages`, `Frontend`, `Backend`, `Databases`, `Tools & AI`).
- **Interactive Project Previews**:
  - *Fisherman Geofence Alert System*: Concept simulation toggling **Safe**, **Warning**, and **Restricted Alert** states with animated GPS radar marker, LED, buzzer, and relay status readouts.
  - *Task Management Web Application (MERN)*: Client-side CRUD preview allowing recruiters to add, complete, filter, and delete demo tasks.
- **System Architecture Modals** explaining the end-to-end flow of both featured projects.
- **One-Click Copy** for email and phone, plus a validated contact form that launches a pre-filled `mailto:` draft.
- **Print-Friendly Stylesheet** (`@media print`) via the **Print Profile** button for quick PDF export.

## Files

- `index.html` — Page structure and content
- `styles.css` — Design tokens, themes, responsive layout, animations, and print styles
- `script.js` — Theme toggle, mobile nav, scroll reveal, skill filter, radar simulator, mini CRUD demo, modal, copy buttons, and contact form handler

## Run Locally

Just double-click `index.html` to open it in any browser, or run a quick local static server:

```powershell
# Using Python (if installed)
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Deploy to Vercel (Free & Fast)

1. Push this folder to a GitHub repository (e.g., `github.com/devas27-hub/portfolio`).
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import the repository.
3. Leave the Framework Preset as **Other** (no build command needed) and click **Deploy**.
4. Optional: Add your custom domain (e.g., `deva.com`) under **Settings → Domains**.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Source**, choose `Deploy from a branch`, select `main` and `/ (root)`, and save.

## Quick Customization Tips

- **Add direct GitHub / Live Demo links**: Inside the `.project-actions` blocks in `index.html`, add `<a href="YOUR_REPO_URL" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">GitHub Repo</a>`.
- **Add downloadable PDF resume**: Place your PDF (e.g., `Devasenapathi_S_Resume.pdf`) in this folder and link it next to the Print Profile button with `<a href="Devasenapathi_S_Resume.pdf" download class="btn btn-ghost">Download Resume</a>`.

