const weddingDate = new Date("2027-01-04T17:00:00+05:30").getTime();

function updateCountdown() {
  const now = Date.now();
  const distance = Math.max(0, weddingDate - now);

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
  if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
  if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
  if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Scroll reveal
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("active");
    });
  },
  { threshold: 0.12 }
);
revealElements.forEach((el) => observer.observe(el));

// Music elements
const musicBtn = document.getElementById("musicBtn") || document.getElementById("music");
const bgMusic = document.getElementById("bg-music");

function startMusic() {
  if (!bgMusic || !bgMusic.getAttribute("src")) return;
  bgMusic
    .play()
    .then(() => {
      musicBtn?.classList.add("is-playing");
      musicBtn?.setAttribute("aria-pressed", "true");
    })
    .catch(() => {});
}

// Envelope open animation
const cover = document.getElementById("cover");
const openBtn = document.getElementById("openEnvelope") || document.getElementById("open");

function revealInvitation() {
  if (!cover || cover.classList.contains("cover--hidden")) return;
  window.scrollTo({ top: 0, behavior: "instant" });
  cover.classList.add("cover--opening");
  startMusic();

  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    cover.classList.add("cover--hidden");
    revealElements.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
        el.classList.add("active");
      }
    });
  }, 1150);
}

openBtn?.addEventListener("click", revealInvitation);
cover?.addEventListener("click", (e) => {
  if (e.target === cover) revealInvitation();
});

// Music toggle button
musicBtn?.addEventListener("click", () => {
  if (!bgMusic || !bgMusic.getAttribute("src")) return;

  if (bgMusic.paused) {
    bgMusic
      .play()
      .then(() => {
        musicBtn.classList.add("is-playing");
        musicBtn.setAttribute("aria-pressed", "true");
      })
      .catch(() => {});
  } else {
    bgMusic.pause();
    musicBtn.classList.remove("is-playing");
    musicBtn.setAttribute("aria-pressed", "false");
  }
});