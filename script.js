// Paste the Kindle store link between the quotes to show "Buy on Kindle".
// Leave it empty to show "Coming soon".
const KINDLE_URL = "";

if (KINDLE_URL) {
  const link = document.createElement("a");
  link.id = "kindle";
  link.className = "button";
  link.href = KINDLE_URL;
  link.textContent = "Buy on Kindle";
  document.getElementById("kindle").replaceWith(link);
}

const video = document.getElementById("video");
const chapters = [...document.querySelectorAll("[data-time]")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let pendingTime = null;

function applyPendingTime() {
  if (pendingTime === null) return;
  video.currentTime = pendingTime;
  pendingTime = null;
}

function playFrom(time) {
  // Some phones load nothing until play() is called, so the seek may have to wait.
  pendingTime = time;
  if (video.readyState >= 1) applyPendingTime();
  video.play().catch(() => {}); // If the browser blocks playback, the controls remain.
  video.scrollIntoView({ block: "center", behavior: reducedMotion.matches ? "auto" : "smooth" });
  video.focus({ preventScroll: true });
}

function markCurrentChapter() {
  const now = video.currentTime + 0.05;
  const current = chapters.filter((chapter) => Number(chapter.dataset.time) <= now).pop();
  for (const chapter of chapters) {
    if (chapter === current) chapter.setAttribute("aria-current", "true");
    else chapter.removeAttribute("aria-current");
  }
}

video.addEventListener("loadedmetadata", applyPendingTime);
for (const event of ["play", "seeked", "timeupdate"]) {
  video.addEventListener(event, markCurrentChapter);
}

for (const chapter of chapters) {
  chapter.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    playFrom(Number(chapter.dataset.time));
  });
}
