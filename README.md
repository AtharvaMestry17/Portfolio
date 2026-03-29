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
| **Repository** | [AtharvaMestry17.github.io](https://github.com/AtharvaMestry17/AtharvaMestry17.github.io) (required name for a **user** GitHub Pages site) |
| **Site (after deploy)** | [https://atharvamestry17.github.io/](https://atharvamestry17.github.io/) |

This folder has **`origin`** set to SSH:

`git@github.com:AtharvaMestry17/AtharvaMestry17.github.io.git`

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

If the repo does not exist yet, create it on GitHub first (empty repo named **AtharvaMestry17.github.io**), then push.

Pushing still requires the key to be added on GitHub (above) or HTTPS with a token.

### Option A — GitHub CLI (recommended)

1. Open PowerShell in this folder and run:

   ```powershell
   & "$env:ProgramFiles\GitHub CLI\gh.exe" auth login
   ```

   Choose **GitHub.com**, **HTTPS**, and complete login in the browser.

2. Create the empty repo (if it does not exist yet) and push:

   ```powershell
   cd d:\Portfolio\GithubPages
   .\scripts\publish-github.ps1
   ```

   Or manually:

   ```powershell
   gh repo create AtharvaMestry17.github.io --public --description "Portfolio — GitHub Pages"
   git push -u origin main
   ```

### Option B — GitHub website only

1. Create a **new** repository: [github.com/new](https://github.com/new)  
   - Name: **AtharvaMestry17.github.io**  
   - Public  
   - **Do not** add README, .gitignore, or license (keep the repo empty).

2. Push:

   ```powershell
   cd d:\Portfolio\GithubPages
   git push -u origin main
   ```

   When prompted for a password, use a [Personal Access Token](https://github.com/settings/tokens) (classic: **repo** scope), not your GitHub account password.

## Enable GitHub Pages (one time)

1. Open the repo on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch” for this workflow).
3. After the first workflow run finishes, the site will be at **https://atharvamestry17.github.io/**.

Every push to **`main`** triggers `.github/workflows/deploy.yml` and redeploys the site.
