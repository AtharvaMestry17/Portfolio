async function loadProjects() {
  const response = await fetch("data/projects.json");
  if (!response.ok) {
    throw new Error("Could not load project data.");
  }
  return response.json();
}

function extractDriveId(url) {
  if (!url) return null;
  const dMatch = url.match(/\/d\/([^/]+)/);
  if (dMatch) return dMatch[1];
  const queryMatch = url.match(/[?&]id=([^&]+)/);
  return queryMatch ? queryMatch[1] : null;
}

function toDrivePreview(url) {
  const fileId = extractDriveId(url);
  return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : null;
}

function toDriveThumbnail(url) {
  const fileId = extractDriveId(url);
  return fileId ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200` : null;
}

function extractYoutubeId(url) {
  if (!url) return null;
  const shortMatch = url.match(/youtu\.be\/([^?&/]+)/);
  if (shortMatch) return shortMatch[1];
  const longMatch = url.match(/[?&]v=([^&/]+)/);
  return longMatch ? longMatch[1] : null;
}

function toYoutubeEmbed(url) {
  const id = extractYoutubeId(url);
  return id ? `https://www.youtube.com/embed/${id}` : null;
}

function isDirectVideoUrl(url) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url || "");
}

/** Build embed / stream URL so playback starts on first click (user gesture). */
function getPlaybackTarget(originalUrl) {
  if (!originalUrl) return null;

  if (isDirectVideoUrl(originalUrl)) {
    return { kind: "direct", url: originalUrl };
  }

  const ytId = extractYoutubeId(originalUrl);
  if (ytId) {
    const params = new URLSearchParams({
      autoplay: "1",
      rel: "0",
      modestbranding: "1",
      playsinline: "1",
    });
    return {
      kind: "iframe",
      url: `https://www.youtube.com/embed/${ytId}?${params.toString()}`,
      allow:
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen",
    };
  }

  const fileId = extractDriveId(originalUrl);
  if (fileId) {
    return {
      kind: "iframe",
      url: `https://drive.google.com/file/d/${fileId}/preview?autoplay=1`,
      allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
    };
  }

  return null;
}

function getPlayableVideoSrc(url) {
  return toYoutubeEmbed(url) || toDrivePreview(url);
}

function imageScrollerMarkup(project) {
  if (!project.images || !project.images.length) {
    return "";
  }
  const imageItems = project.images
    .map(
      (src, idx) =>
        `<img class="scroller-image" src="${src}" alt="${project.title} image ${idx + 1}" loading="lazy" />`
    )
    .join("");

  return `
    <div class="image-scroller-wrap">
      <div class="image-scroller">${imageItems}</div>
    </div>
  `;
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function mediaMarkup(project) {
  const videoUrl = project.video || "";
  const directOverride = project.videoDirectUrl || "";
  const playbackSource = directOverride || videoUrl;

  if (!playbackSource) {
    return imageScrollerMarkup(project);
  }

  const thumbBase = videoUrl || playbackSource;
  const thumbnailUrl = project.videoThumbnail || toDriveThumbnail(thumbBase) || "";
  const safePoster = thumbnailUrl
    ? `<img class="project-poster" src="${thumbnailUrl}" alt="${project.title} video thumbnail" loading="lazy" />`
    : `<div class="project-poster fallback-poster">Video Preview</div>`;
  const hasPlayer = Boolean(getPlaybackTarget(playbackSource));
  const playerMarkup = hasPlayer
    ? `<button type="button" class="play-video-btn" data-original-url="${escapeAttr(playbackSource)}" data-title="${escapeAttr(project.title)}" aria-label="Play ${escapeAttr(project.title)} video">${safePoster}<span class="play-chip">Play</span></button>`
    : `<a class="btn btn-secondary media-open-link" href="${escapeAttr(videoUrl || playbackSource)}" target="_blank" rel="noopener noreferrer">Open Video</a>`;

  return `
    <div class="media-stack">
      ${playerMarkup}
      ${imageScrollerMarkup(project)}
    </div>
  `;
}

function cardMarkup(project) {
  const tags = (project.tags || []).map((tag) => `<span class="tag">${tag}</span>`).join("");
  const imageLink = project.imagesFolder
    ? `<a class="btn btn-secondary" href="${project.imagesFolder}" target="_blank" rel="noopener noreferrer">Images</a>`
    : "";
  const detailsLink = project.detailsLink
    ? `<a class="btn btn-secondary" href="${project.detailsLink}" target="_blank" rel="noopener noreferrer">Details</a>`
    : "";

  return `
    <article class="project-card" data-category="${project.category}">
      ${mediaMarkup(project)}
      <div class="project-content">
        <h3>${project.title}</h3>
        <p>${project.brief}</p>
        <div class="project-tags">${tags}</div>
        <div class="project-links">
          ${project.video ? `<a class="btn btn-secondary" href="${project.video}" target="_blank" rel="noopener noreferrer">Video</a>` : ""}
          ${imageLink}
          ${detailsLink}
        </div>
      </div>
    </article>
  `;
}

function renderProjects(projects, filter = "projects") {
  const container = document.getElementById("project-grid");
  const filtered = filter === "all" ? projects : projects.filter((project) => project.category === filter);
  container.innerHTML = filtered.map(cardMarkup).join("");
  wireVideoPlayers(container);
}

function wireVideoPlayers(container) {
  container.querySelectorAll(".play-video-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const original = button.dataset.originalUrl;
      const title = button.dataset.title || "Project";
      if (!original) return;

      const target = getPlaybackTarget(original);
      if (!target) return;

      if (target.kind === "direct") {
        const video = document.createElement("video");
        video.className = "project-media project-media--native";
        video.src = target.url;
        video.controls = true;
        video.playsInline = true;
        video.setAttribute("playsinline", "");
        video.setAttribute("controlsList", "nodownload");
        video.title = `${title} video`;
        video.autoplay = true;
        button.replaceWith(video);
        video.play().catch(() => {});
        return;
      }

      const iframe = document.createElement("iframe");
      iframe.className = "project-media";
      iframe.src = target.url;
      iframe.title = `${title} video`;
      iframe.allow = target.allow;
      iframe.setAttribute("allowfullscreen", "true");
      button.replaceWith(iframe);
    });
  });
}

function activateTabs(projects) {
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-selected", "true");
      renderProjects(projects, button.dataset.filter);
    });
  });
}

async function initPortfolio() {
  try {
    const projects = await loadProjects();
    renderProjects(projects);
    activateTabs(projects);
  } catch (error) {
    const container = document.getElementById("project-grid");
    container.innerHTML = "<p>Project data is loading issue. Please try again shortly.</p>";
    console.error(error);
  }
}

initPortfolio();
