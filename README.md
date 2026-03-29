# Atharva Mestry Portfolio (GitHub Pages)

This is a one-page portfolio focused on mechanical and robotics roles.

## Repository (Git)

The repo is initialized in this folder with the default branch **`main`**. If Git is not on your PATH yet, use the full path to `git.exe` (for example `C:\Program Files\Git\bin\git.exe` on Windows) or restart the terminal after installing [Git for Windows](https://git-scm.com/download/win).

Typical workflow:

```bash
cd path/to/GithubPages
git status
git add -A
git commit -m "Describe your change"
```

First-time push to GitHub (after creating an empty repo):

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Local preview before pushing:

```bash
python -m http.server 5500
```

Then open [http://localhost:5500](http://localhost:5500).

## Files

- `index.html` - page structure and recruiter-focused sections
- `styles.css` - editorial / lab-style theme (light, typography-forward)
- `scripts.js` - loads and renders project cards from JSON; video embeds
- `data/projects.json` - project database for tiles/media links
- `assets/` - images and optional self-hosted video files
- `pdf/` - resume PDFs linked from the site
- `.github/workflows/deploy.yml` - automatic GitHub Pages deploy on push

## Update Projects

Edit `data/projects.json` and add entries like:

```json
{
  "title": "Project name",
  "brief": "1-2 line impact statement",
  "category": "projects",
  "tags": ["CAD", "Controls"],
  "video": "https://drive.google.com/file/d/FILE_ID/view",
  "videoThumbnail": "https://optional-thumbnail-url",
  "images": [
    "https://your-image-url-1.jpg",
    "https://your-image-url-2.jpg"
  ],
  "imagesFolder": "https://drive.google.com/drive/folders/FOLDER_ID",
  "detailsLink": "https://optional-link",
  "videoDirectUrl": "assets/your-video.mp4"
}
```

Notes:

- `category` can be `projects` or `research`.
- **YouTube**: embed uses `autoplay=1` on first click so playback starts immediately; controls behave like the normal YouTube player (hover to show).
- **Google Drive**: the preview iframe may still show Google’s own play control; that is a Drive limitation. For **true one-click playback** with native HTML5 controls, add an MP4 to the repo (e.g. `assets/project.mp4`) and set **`videoDirectUrl`** to that path (keep `video` for the Drive link if you still want a “open in Drive” fallback).
- `video` supports Drive or YouTube URLs for in-page embed.
- `images` renders as a horizontal image scroller in each project card.
- For hosted sites, image/video URLs must be web-accessible (local `D:\...` paths will not load in browser).
- Keep Drive files/folders shared for public viewing if you want recruiters to view media.

## GitHub account and live URL

| | |
|---|---|
| **Username** | [AtharvaMestry17](https://github.com/AtharvaMestry17) |
| **Repository** | [AtharvaMestry17/Portfolio](https://github.com/AtharvaMestry17/Portfolio) |
| **Site (after deploy)** | [https://atharvamestry17.github.io/Portfolio/](https://atharvamestry17.github.io/Portfolio/) (project site; path matches the repo name) |

This folder has **`origin`** set to SSH:

`git@github.com:AtharvaMestry17/Portfolio.git`

Git user email in this repo: **atharva.m172000@gmail.com**.

### SSH key (this PC)

A dedicated key was generated (private key stays only under your user profile — **never** share or commit it):

- Private: `C:\Users\athar\.ssh\id_ed25519_portfolio_github` (secret)
- Public: `C:\Users\athar\.ssh\id_ed25519_portfolio_github.pub` (paste into GitHub)

`C:\Users\athar\.ssh\config` points `github.com` at that key.

**Add the public key on GitHub:** [SSH and GPG keys](https://github.com/settings/keys) → **New SSH key** → paste the **entire** `.pub` line → Save.

Then test:

```powershell
ssh -T git@github.com
```

You should see: `Hi AtharvaMestry17! You've successfully authenticated...`

## Publish to GitHub (first time)

After SSH works, push from this folder:

```powershell
cd d:\Portfolio\GithubPages
git push -u origin main
```

## Enable GitHub Pages (required before deploy works)

The workflow uses **`actions/configure-pages`**, which calls GitHub’s API to read your Pages site. If Pages has **never** been turned on for this repo, that API returns **404 Not Found** and you see:

`Get Pages site failed` / `HttpError: Not Found`

Do this **in the GitHub website** (order matters: enable Pages **before** expecting the workflow to pass):

### 1. Turn on Pages and choose GitHub Actions

1. Open **[Portfolio → Settings → Pages](https://github.com/AtharvaMestry17/Portfolio/settings/pages)**.
2. Under **Build and deployment** → **Source**, select **GitHub Actions** (not “Deploy from a branch”).
3. If you only see “Deploy from a branch”, pick any branch once, **Save**, then change **Source** to **GitHub Actions** when it appears, or refresh the page — the UI must show Pages as building via **Actions**.

Until **Source** is **GitHub Actions**, the Pages site record may not exist and the deploy workflow will fail at “Setup Pages”.

### 2. Allow workflows to use `GITHUB_TOKEN` (if deploy still fails)

1. **[Settings → Actions → General](https://github.com/AtharvaMestry17/Portfolio/settings/actions)**.
2. Under **Workflow permissions**, choose **Read and write permissions** (needed for `pages: write` / deployment in many setups).
3. **Save**.

### 3. Run the workflow again

**Actions** → **Deploy Portfolio to GitHub Pages** → **Re-run all jobs**.

After a green run, the site should be **[https://atharvamestry17.github.io/Portfolio/](https://atharvamestry17.github.io/Portfolio/)**.

Every push to **`main`** triggers `.github/workflows/deploy.yml` and redeploys the site.

**Optional:** For the root URL `https://atharvamestry17.github.io/` (no `/Portfolio/`), use a repo named **`AtharvaMestry17.github.io`** or a custom domain in Pages settings.
