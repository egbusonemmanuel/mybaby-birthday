"use strict";

// Keep image paths and captions together so photos and memories are easy to personalize.
const memories = [
  { file: "IMG_20260508_174613.jpg", caption: "A day made better by you", date: "May 2026" },
  { file: "IMG_20260607_210947.jpg", caption: "One of my favourite little moments", date: "June 2026" },
  { file: "IMG_20260612_172449.jpg", caption: "Us, just as we are", date: "June 2026" },
  { file: "IMG_20260612_173353.jpg", caption: "A moment I’m keeping", date: "June 2026" },
  { file: "IMG_20260612_174405.jpg", caption: "My favourite company", date: "June 2026" },
  { file: "IMG_20260629_192421.jpg", caption: "A little snapshot of you", date: "June 2026" },
  { file: "IMG_20260711_181321.jpg", caption: "One for the memory book", date: "July 2026" },
  { file: "IMG_20260721_210107.jpg", caption: "Just happy to be here with you", date: "July 2026" },
  { file: "IMG_20260724_162536.jpg", caption: "A favourite face, a favourite day", date: "July 2026" },
  { file: "IMG_20260724_193913.jpg", caption: "My kind of picture-perfect", date: "July 2026" },
  { file: "IMG-20260820-WA0029.jpg", caption: "Just you, effortlessly lovely", date: "August 2026" },
  { file: "IMG_20261009_115533.jpg", caption: "Another moment I treasure", date: "October 2026" },
  { file: "IMG_20261218_164642.jpg", caption: "The birthday girl, being lovely", date: "December 2026" },
  { file: "IMG_20261218_164645.jpg", caption: "A day worth celebrating", date: "December 2026" },
  { file: "IMG_20261218_164647.jpg", caption: "One more for the keepsake box", date: "December 2026" },
  { file: "IMG_20261218_164650.jpg", caption: "A sweet little memory", date: "December 2026" },
  { file: "IMG_20261218_164658.jpg", caption: "A moment I’m glad we have", date: "December 2026" },
  { file: "IMG_20261218_164701.jpg", caption: "Here’s to more days like this", date: "December 2026" },
  { file: "IMG_20261218_165119.jpg", caption: "My favourite kind of day", date: "December 2026" },
  { file: "IMG_20261218_165124.jpg", caption: "You make the picture", date: "December 2026" },
  { file: "IMG_20261218_165127.jpg", caption: "A little day, a lot of love", date: "December 2026" },
  { file: "IMG_20261218_165920.jpg", caption: "Another one for always", date: "December 2026" },
  { file: "IMG_20261218_165927.jpg", caption: "One of a hundred reasons", date: "December 2026" },
  { file: "IMG_20261218_165929.jpg", caption: "The kind of moment I love", date: "December 2026" },
  { file: "IMG_20261218_165935.jpg", caption: "A favourite from our day", date: "December 2026" },
  { file: "IMG_20261218_170043.jpg", caption: "So glad this one is ours", date: "December 2026" },
  { file: "IMG_20261218_170146.jpg", caption: "To this moment, and many more", date: "December 2026" }
];

const opening = document.querySelector("#opening");
const goldenBox = document.querySelector("#golden-box");
const enterButton = document.querySelector("#enter-button");
const site = document.querySelector("#site");
const canvas = document.querySelector("#sparkle-canvas");
const context = canvas.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let particles = [];
let animationFrame = 0;
let celebrationTimer;
let opened = false;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createBurst() {
  resizeCanvas();
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const count = reducedMotion ? 18 : (window.innerWidth < 600 ? 90 : 155);

  particles = Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * 2 * index) / count + Math.random() * 0.3;
    const speed = 1.2 + Math.random() * 5.5;
    return {
      x: centerX + (Math.random() - 0.5) * 55,
      y: centerY + (Math.random() - 0.5) * 55,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 1 + Math.random() * 2.8,
      life: 0.78 + Math.random() * 0.22,
      decay: 0.003 + Math.random() * 0.007,
      hue: 35 + Math.random() * 22,
      star: index % 6 === 0,
      spin: Math.random() * Math.PI
    };
  });

  const startedAt = performance.now();
  function draw(now) {
    const elapsed = now - startedAt;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((particle) => {
      particle.life -= particle.decay;
      particle.spin += 0.035;
      particle.vx *= 0.992;
      particle.vy *= 0.992;
      particle.x += particle.vx + Math.sin(particle.spin) * 0.35;
      particle.y += particle.vy + Math.cos(particle.spin) * 0.35;
      if (particle.life <= 0) return;

      context.globalAlpha = Math.min(1, particle.life * 1.8);
      context.fillStyle = `hsl(${particle.hue} 88% ${68 + (1 - particle.life) * 20}%)`;
      if (particle.star) {
        context.font = `${particle.size * 5}px Georgia`;
        context.fillText("✦", particle.x, particle.y);
      } else {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
      }
    });
    context.globalAlpha = 1;

    if (elapsed < 3100) {
      animationFrame = window.requestAnimationFrame(draw);
    } else {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }
  animationFrame = window.requestAnimationFrame(draw);
}

function enterCelebration() {
  if (opening.classList.contains("is-leaving")) return;
  window.clearTimeout(celebrationTimer);
  window.cancelAnimationFrame(animationFrame);
  startMusic();
  opening.classList.add("is-leaving");
  site.inert = false;
  site.classList.add("is-visible");
  window.setTimeout(() => {
    opening.hidden = true;
    site.querySelector("#home").focus({ preventScroll: true });
    initScrollReveals();
  }, 1050);
}

goldenBox.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  startMusic();
  opening.classList.add("is-celebrating");
  createBurst();
  celebrationTimer = window.setTimeout(enterCelebration, 3400);
});

enterButton.addEventListener("click", enterCelebration);
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const siteHeader = document.querySelector("#site-header");
const scrollProgress = document.querySelector("#scroll-progress");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  siteHeader.classList.toggle("is-scrolled", scrollY > 36);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && maxScroll > 0) {
    scrollProgress.style.width = `${Math.min(100, (scrollY / maxScroll) * 100)}%`;
  }
}, { passive: true });

// Add subtle twinkling stars to the hero background.
const heroStars = document.querySelector("#hero-stars");
if (heroStars && !reducedMotion) {
  for (let i = 0; i < 22; i += 1) {
    const star = document.createElement("span");
    star.className = "ambient-star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty("--star-size", `${1.5 + Math.random() * 2}px`);
    star.style.setProperty("--star-duration", `${3.8 + Math.random() * 4.5}s`);
    star.style.setProperty("--star-delay", `${Math.random() * 5}s`);
    heroStars.append(star);
  }
}

// Reveal sections and cards gently as the visitor scrolls.
function initScrollReveals() {
  const targets = document.querySelectorAll(".section-heading, .photo-card, .notes-heading, .note-card, .letter, .wish-card, .gallery-footnote");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-in-view"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in-view");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
  targets.forEach((el) => observer.observe(el));
}

// Render the provided local photos. Replace a filename or caption here to personalize a card.
const photoGrid = document.querySelector("#photo-grid");
const photoPath = (file) => `ruth-pictures/${encodeURIComponent(file)}`;

memories.forEach((memory, index) => {
  const figure = document.createElement("figure");
  figure.className = "photo-card reveal";
  figure.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
  figure.innerHTML = `
    <button class="photo-button" type="button" data-photo-index="${index}" aria-label="View photo: ${memory.caption}, ${memory.date}">
      <img src="${photoPath(memory.file)}" alt="${memory.caption}" loading="lazy" decoding="async">
      <span class="photo-zoom" aria-hidden="true">↗</span>
    </button>
    <figcaption><span class="photo-caption">${memory.caption}</span><span class="photo-date">${memory.date}</span></figcaption>
  `;
  photoGrid.append(figure);
});

// Render chapter filter pills so 27 photos feel curated and easy to browse.
const galleryFilters = document.querySelector("#gallery-filters");
const chapterDefs = [
  { id: "all", label: "All memories", match: () => true },
  { id: "early", label: "May – Jul", match: (m) => /May|June|July/.test(m.date) },
  { id: "autumn", label: "Aug – Oct", match: (m) => /August|October/.test(m.date) },
  { id: "birthday", label: "Birthday Shoot", match: (m) => /December/.test(m.date) }
];
let activeChapter = "all";

chapterDefs.forEach((chapter) => {
  const count = memories.filter(chapter.match).length;
  const button = document.createElement("button");
  button.type = "button";
  button.className = `filter-pill${chapter.id === "all" ? " is-active" : ""}`;
  button.setAttribute("role", "tab");
  button.setAttribute("aria-selected", String(chapter.id === "all"));
  button.dataset.chapter = chapter.id;
  button.innerHTML = `${chapter.label}<span>${count}</span>`;
  galleryFilters.append(button);
});

galleryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-chapter]");
  if (!button) return;
  activeChapter = button.dataset.chapter;
  const def = chapterDefs.find((c) => c.id === activeChapter) || chapterDefs[0];
  galleryFilters.querySelectorAll(".filter-pill").forEach((pill) => {
    const isActive = pill === button;
    pill.classList.toggle("is-active", isActive);
    pill.setAttribute("aria-selected", String(isActive));
  });
  photoGrid.querySelectorAll(".photo-card").forEach((card, index) => {
    const show = def.match(memories[index]);
    card.classList.toggle("is-filtered-out", !show);
    if (show) card.classList.add("is-in-view");
  });
});

document.querySelectorAll(".section-heading, .notes-heading, .note-card, .letter, .wish-card, .gallery-footnote").forEach((el, index) => {
  el.classList.add("reveal");
  if (el.classList.contains("note-card")) {
    el.style.setProperty("--reveal-delay", `${(index % 4) * 85}ms`);
  }
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxDate = document.querySelector("#lightbox-date");
const lightboxCounter = document.querySelector("#lightbox-counter");
let activePhoto = 0;

function showPhoto(index, immediate = false) {
  activePhoto = (index + memories.length) % memories.length;
  const memory = memories[activePhoto];
  const applyPhoto = () => {
    lightboxImage.src = photoPath(memory.file);
    lightboxImage.alt = memory.caption;
    lightboxCaption.textContent = memory.caption;
    lightboxDate.textContent = memory.date;
    lightboxCounter.textContent = `${activePhoto + 1} / ${memories.length}`;
    lightboxImage.classList.remove("is-changing");
  };
  if (immediate) {
    applyPhoto();
    return;
  }
  lightboxImage.classList.add("is-changing");
  window.setTimeout(applyPhoto, 110);
}

photoGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-photo-index]");
  if (!button) return;
  showPhoto(Number(button.dataset.photoIndex), true);
  lightbox.showModal();
});

document.querySelector("#lightbox-close").addEventListener("click", () => lightbox.close());
document.querySelector("#lightbox-prev").addEventListener("click", () => showPhoto(activePhoto - 1));
document.querySelector("#lightbox-next").addEventListener("click", () => showPhoto(activePhoto + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
  if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
});

// Touch swipe support inside the lightbox for mobile visitors.
let touchStartX = 0;
lightbox.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });
lightbox.addEventListener("touchend", (event) => {
  const deltaX = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(deltaX) < 50) return;
  showPhoto(deltaX > 0 ? activePhoto - 1 : activePhoto + 1);
}, { passive: true });

document.querySelectorAll(".note-card").forEach((card) => {
  card.addEventListener("click", () => {
    const isOpen = card.getAttribute("aria-pressed") === "true";
    card.setAttribute("aria-pressed", String(!isOpen));
  });
});

// Plays the local song with a gentle fade-in and fade-out.
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");
const musicProgressBar = document.querySelector("#music-progress-bar");
const bgMusic = document.querySelector("#bg-music");
const TARGET_VOLUME = 0.65;
let fadeFrame = 0;
let userPausedMusic = false;

if (bgMusic && musicProgressBar) {
  bgMusic.addEventListener("timeupdate", () => {
    if (!bgMusic.duration) return;
    musicProgressBar.style.width = `${(bgMusic.currentTime / bgMusic.duration) * 100}%`;
  });
}

function updateMusicUI(isPlaying) {
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.classList.toggle("is-playing", isPlaying);
  musicToggle.setAttribute("aria-label", isPlaying ? "Pause Eden by Anendlessocean" : "Play Eden by Anendlessocean");
  if (musicLabel) musicLabel.textContent = isPlaying ? "Playing" : "Play song";
}

function fadeVolume(target, duration, onComplete) {
  window.cancelAnimationFrame(fadeFrame);
  const startVolume = bgMusic.volume;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    bgMusic.volume = Math.max(0, Math.min(1, startVolume + (target - startVolume) * eased));
    if (progress < 1) {
      fadeFrame = window.requestAnimationFrame(step);
    } else if (onComplete) {
      onComplete();
    }
  }
  fadeFrame = window.requestAnimationFrame(step);
}

async function startMusic(fromToggle = false) {
  if (!bgMusic) return;
  if (!fromToggle && (userPausedMusic || !bgMusic.paused)) return;
  userPausedMusic = false;
  try {
    if (bgMusic.paused) bgMusic.volume = 0;
    await bgMusic.play();
    fadeVolume(TARGET_VOLUME, 1400);
    updateMusicUI(true);
  } catch (error) {
    updateMusicUI(false);
    musicToggle.setAttribute("aria-label", "Tap to play Eden by Anendlessocean");
    console.warn("Audio playback could not start yet.", error);
  }
}

function stopMusic() {
  if (!bgMusic) return;
  userPausedMusic = true;
  updateMusicUI(false);
  fadeVolume(0, 650, () => {
    bgMusic.pause();
  });
}

bgMusic.addEventListener("error", () => {
  updateMusicUI(false);
  musicToggle.setAttribute("aria-label", "Could not load background song");
  if (musicLabel) musicLabel.textContent = "Unavailable";
});

musicToggle.addEventListener("click", async () => {
  if (musicToggle.getAttribute("aria-pressed") === "true") {
    stopMusic();
    return;
  }
  await startMusic(true);
});

// Interactive birthday candle wish moment.
const wishSection = document.querySelector(".wish-card");
const candleButton = document.querySelector("#candle-button");
const wishSubtitle = document.querySelector("#wish-subtitle");
const wishRelight = document.querySelector("#wish-relight");
const wishCanvas = document.querySelector("#wish-canvas");
const wishCtx = wishCanvas ? wishCanvas.getContext("2d") : null;

function burstWishSparks() {
  if (!wishCanvas || !wishCtx || reducedMotion) return;
  const rect = wishCanvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  wishCanvas.width = Math.floor(rect.width * ratio);
  wishCanvas.height = Math.floor(rect.height * ratio);
  wishCtx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const originX = rect.width / 2;
  const originY = rect.height * 0.48;
  const sparks = Array.from({ length: 48 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 48 + Math.random() * 0.25;
    const speed = 1 + Math.random() * 3.8;
    return {
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.9,
      size: 1.5 + Math.random() * 2.5,
      life: 1,
      decay: 0.01 + Math.random() * 0.012
    };
  });

  function drawSparks() {
    wishCtx.clearRect(0, 0, rect.width, rect.height);
    let alive = false;
    sparks.forEach((s) => {
      s.life -= s.decay;
      if (s.life <= 0) return;
      alive = true;
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.035;
      wishCtx.globalAlpha = s.life;
      wishCtx.fillStyle = "#f4dca0";
      wishCtx.beginPath();
      wishCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      wishCtx.fill();
    });
    wishCtx.globalAlpha = 1;
    if (alive) window.requestAnimationFrame(drawSparks);
    else wishCtx.clearRect(0, 0, rect.width, rect.height);
  }
  window.requestAnimationFrame(drawSparks);
}

if (candleButton && wishSection) {
  candleButton.addEventListener("click", () => {
    if (wishSection.classList.contains("is-blown")) return;
    wishSection.classList.add("is-blown");
    candleButton.setAttribute("aria-pressed", "true");
    if (wishSubtitle) wishSubtitle.textContent = "Your wish has been sent up into the night. ✨";
    if (wishRelight) wishRelight.hidden = false;
    burstWishSparks();
  });
}

if (wishRelight && candleButton && wishSection) {
  wishRelight.addEventListener("click", () => {
    wishSection.classList.remove("is-blown");
    candleButton.setAttribute("aria-pressed", "false");
    if (wishSubtitle) wishSubtitle.textContent = "Close your eyes, think of something wonderful, and tap the candle to blow it out.";
    wishRelight.hidden = true;
  });
}
