# Gowtham Muthusamy — DevOps & Cloud Engineering Portfolio

A responsive static portfolio for GitHub Pages. No build process, external dependencies, analytics or API keys are required.

## Publish using GitHub Pages (free public hosting)

1. Sign in to GitHub and create a **public** repository named `YOUR-USERNAME.github.io`, using your actual GitHub username.
2. Unzip this package. Upload the **contents** of the extracted folder to the repository root, not the enclosing folder. Ensure `index.html`, `css/`, `js/`, `assets/`, `README.md` and `.nojekyll` are at the root.
3. Commit the files to the `main` branch.
4. Go to repository **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, select **main** and **/ (root)**, then **Save**.
5. When deployment completes, open the site URL shown in Pages settings, typically `https://YOUR-USERNAME.github.io/`. If you use a different repository name, the URL will typically include that repository name.
6. Add the published URL to your LinkedIn contact information and Naukri profile/resume.

### Optional: publish via Git

Run these commands in the extracted folder after creating an empty repository. Replace YOUR-USERNAME with your own username.

```bash
git init
git add .
git commit -m "Publish DevOps portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
git push -u origin main
```

GitHub may prompt you to authenticate. Enable Pages as above.

## Local preview

Open index.html directly, or start a simple local server:

```bash
python -m http.server 8000
```

Visit http://localhost:8000.

## Project structure

- index.html — content: hero, about, experience, skills, selected work, credentials, contact
- css/style.css — clean light/dark design, responsive layout, print styles
- js/main.js — theme toggle, mobile menu, active-section highlight, scroll reveal
- assets/og-image.png — 1200×630 preview image shown when the link is shared on LinkedIn, Slack, WhatsApp, etc.
- assets/favicon.svg — browser tab icon
- assets/Gowtham_Muthusamy_Public_Resume.pdf — privacy-safe downloadable resume
- .nojekyll — serves files as-is on GitHub Pages

## After you know your GitHub username

Replace every `YOUR-USERNAME` in index.html (canonical URL, og:url, og:image, GitHub button) with your username. The share preview image only works with the full absolute URL. Test the preview at https://www.linkedin.com/post-inspector/ after publishing.

## Review before publishing

- Confirm public display of employment, dates, location, education and certification. The certification date is from the resume; the AWS link is general, not an individual credential verification. Add a verified badge URL only if you have one.
- The public resume excludes phone number, personal email, client names and unverified performance metrics.
- The three professional examples are anonymized summaries and their diagrams are illustrative, not actual client architectures.
- The three planned labs are proposals, not finished repositories. No fake GitHub repository URLs are included. Once labs are complete, change their status and add authentic repository URLs and locally produced diagrams to the matching cards.
- Add your actual GitHub profile link in the contact section after confirming the username. The existing LinkedIn link is taken from the supplied resume.
- Check the site on both desktop and mobile and test the downloadable resume and links.
- Never add company source code, confidential infrastructure details, credentials, production data or internal documents to public repositories.
- AWS lab resources may incur charges; review budgets and destroy lab infrastructure when finished.

## Customize

Edit text and project cards in index.html. Theme colors are CSS variables in css/style.css. To replace the downloadable resume, use the same filename or update both download links. All file references are relative so the site works from a user or project repository.
