// Countdown timer (IST +05:30)
const weddingDate = new Date("2026-12-29T17:00:00+05:30").getTime();

function updateCountdown() {
  const distance = Math.max(0, weddingDate - Date.now());
  const values = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance / 3600000) % 24),
    minutes: Math.floor((distance / 60000) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
  for (const [id, value] of Object.entries(values)) {
    const el = document.getElementById(id);
    if (el) el.textContent = String(value).padStart(2, "0");
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Scroll-triggered fade-in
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

// Staged envelope opening
const cover = document.getElementById("cover");
const openBtn = document.getElementById("open");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.body.classList.add("is-locked");

function revealInvitation() {
  if (!cover || cover.classList.contains("cover--opening")) return;

  cover.classList.add("cover--opening"); // seal fades, flap opens
  setTimeout(() => cover.classList.add("cover--letter"), reduceMotion ? 0 : 700);   // letter slides up
  setTimeout(() => cover.classList.add("cover--leaving"), reduceMotion ? 0 : 1900); // cover fades out

  setTimeout(() => {
    cover.classList.add("cover--hidden");
    document.body.classList.remove("is-locked");
    window.scrollTo(0, 0);
    revealElements.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
        el.classList.add("active");
      }
    });
  }, reduceMotion ? 50 : 2800);
}

openBtn?.addEventListener("click", revealInvitation);

// Music toggle
const musicBtn = document.getElementById("music");
const bgMusic = document.getElementById("bg-music");

musicBtn?.addEventListener("click", () => {
  const isPlaying = musicBtn.classList.toggle("is-playing");
  musicBtn.setAttribute("aria-pressed", String(isPlaying));
  musicBtn.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");

  if (bgMusic && bgMusic.getAttribute("src")) {
    if (isPlaying) bgMusic.play().catch(() => {});
    else bgMusic.pause();
  }
});
