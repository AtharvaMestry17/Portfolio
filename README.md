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

## Hosting (Automated)

1. Create a GitHub repository.
2. Push this folder to the `main` branch.
3. In repository settings, enable Pages and set source to **GitHub Actions**.
4. Every push to `main` auto-deploys your site.
