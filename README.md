# Md Musa Haque — AI Research Portfolio (GitHub Pages)

A modern, responsive, futuristic-academic research portfolio built for **zero-build GitHub Pages deployment**. Everything—profile details, statistics, skills, projects, work experience, verified publications, future research ideas, achievements, and contact links—is managed in one clean configuration file: **`js/data.js`**.

## Project Structure

```text
md-musa-haque-portfolio/
├── index.html                  # Main responsive HTML5 page (SEO + Open Graph + JSON-LD)
├── favicon.svg                 # Custom glowing "M" browser favicon
├── .nojekyll                   # Ensures clean static serving on GitHub Pages
├── README.md                   # Deployment & maintenance guide
├── assets/
│   ├── Md_Musa_Haque_CV.pdf    # Latest uploaded CV (one-click download)
│   └── profile-picture.png     # Latest uploaded profile picture
├── css/
│   └── styles.css              # Cosmic dark/light theme, animated conic borders & layouts
└── js/
    ├── data.js                 # ⭐ Edit THIS file to update any content or statistics
    ├── constellation.js        # Interactive 3D wireframe/constellation engine (7 domains)
    └── app.js                  # Dynamic rendering, filters, BibTeX modal & animations
```

## Deploy to GitHub Pages (3 Steps)

1. Create a public GitHub repository named **`<your-username>.github.io`** (or any repo name for a project site).
2. Upload **all files and folders** from this directory to the root of the repository (`main` branch).
3. In GitHub, open **Settings → Pages**, select **Deploy from a branch**, choose **`main`** / **`/(root)`**, and click **Save**.
   Your site will go live in 1–2 minutes at `https://<your-username>.github.io/`.

## Easy Maintenance

- **Update your CV:** Replace `assets/Md_Musa_Haque_CV.pdf` (keeping the same filename) or update `profile.cvUrl` in `js/data.js`.
- **Update your photo:** Replace `assets/profile-picture.png`.
- **Update stats, publications, projects, experience, or ideas:** Edit the corresponding array in `js/data.js`—no HTML or CSS changes required.
- **Note on Live Statistics:** Google Scholar does not offer a public CORS-enabled JSON API for static browsers, so verified numbers are stored cleanly in `js/data.js` (`stats.items`). The **Sync Live (ORCID)** button optionally pings ORCID's public API (`0009-0001-0872-6581`) without fabricating numbers if offline.

## Items Verified & Flagged for Quick Review

1. **ResearchGate URL:** Your uploaded `Profile link.docx` had the Google Scholar URL pasted beside ResearchGate; this site links directly to your verified ResearchGate profile (`https://www.researchgate.net/profile/Md_Musa_Haque`).
2. **Peer Review Certificate Count:** Page 2 of `Md_Musa_Haque_CV.pdf` lists `"International Journal of Electrical and Computer Engineering (2)"` twice. The portfolio displays **25** (sum of the 11 unique journals) rather than **27** (raw sum with duplicate). Update `stats.items` and `achievements.peerReviews` in `js/data.js` if those represent two separate sets.
3. **IEEE IATMSI-2022 Paper URL:** Because no public IEEE Xplore DOI was indexed in web search, that single paper links to your Google Scholar profile—replace its `url` and `doi` in `js/data.js` once you paste the IEEE Xplore link.
