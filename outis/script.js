document.documentElement.classList.add("js");

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

requestAnimationFrame(() => {
  document.documentElement.classList.add("is-ready");
});

const reel = document.getElementById("reel");
const pause = document.getElementById("pause");
if (reel && pause) {
  if (reduce) {
    reel.removeAttribute("autoplay");
    reel.pause();
  }
  pause.addEventListener("click", () => {
    if (reel.paused) {
      reel.play().catch(() => {});
      pause.textContent = "Pause reel";
      pause.setAttribute("aria-pressed", "false");
    } else {
      reel.pause();
      pause.textContent = "Play reel";
      pause.setAttribute("aria-pressed", "true");
    }
  });
}

const modes = document.getElementById("modes");
const tabs = Array.from(document.querySelectorAll(".mode-tab"));
const panels = {
  "tab-pin": document.getElementById("panel-pin"),
  "tab-drive": document.getElementById("panel-drive"),
  "tab-cell": document.getElementById("panel-cell"),
};
const modeName = { "tab-pin": "pin", "tab-drive": "drive", "tab-cell": "cell" };

function selectTab(tab) {
  tabs.forEach((item) => {
    const on = item === tab;
    item.setAttribute("aria-selected", on ? "true" : "false");
    item.tabIndex = on ? 0 : -1;
    const panel = panels[item.id];
    if (panel) panel.hidden = !on;
  });
  if (modes) modes.dataset.mode = modeName[tab.id] || "pin";
}

if (modes) modes.dataset.mode = "pin";

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = tabs[(index + 1) % tabs.length];
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = tabs[(index - 1 + tabs.length) % tabs.length];
    if (event.key === "Home") next = tabs[0];
    if (event.key === "End") next = tabs[tabs.length - 1];
    if (!next) return;
    event.preventDefault();
    selectTab(next);
    next.focus();
  });
});

const seam = document.querySelector(".seam");
const seamNext = document.querySelector(".seam-next");
function scrubSeam() {
  if (!seam || !seamNext || reduce) return;
  const rect = seam.getBoundingClientRect();
  const travel = seam.offsetHeight - window.innerHeight;
  const raw = travel <= 0 ? 1 : (-rect.top) / travel;
  const p = Math.min(1, Math.max(0, raw));
  const inset = 16 * (1 - p);
  const side = 18 * (1 - p);
  const scale = 1.18 - 0.18 * p;
  seamNext.style.clipPath = "inset(" + inset + "% " + side + "% " + inset + "% " + side + "%)";
  seamNext.style.transform = "scale(" + scale + ")";
}
scrubSeam();
window.addEventListener("scroll", scrubSeam, { passive: true });
window.addEventListener("resize", scrubSeam);

const votes = Array.from(document.querySelectorAll(".vote"));
const status = document.getElementById("gauge-status");
const stored = localStorage.getItem("outis-discord-interest");

function paintVote(value) {
  votes.forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.vote === value ? "true" : "false");
  });
  if (!status) return;
  if (value === "yes") status.textContent = "Noted on this device: you want the Discord. Nothing was sent.";
  else if (value === "later") status.textContent = "Noted on this device: not yet. Nothing was sent.";
  else status.textContent = "Your choice stays on this device. Nothing is sent.";
}
paintVote(stored);
votes.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.dataset.vote;
    localStorage.setItem("outis-discord-interest", value);
    paintVote(value);
  });
});
