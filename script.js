"use strict";

// Keep image paths and captions together so photos and memories are easy to personalize.
const memories = [
  { file: "IMG_20260508_174613.jpg", caption: "A day made better by you", date: "May 2026" },
  { file: "IMG_20260607_210947.jpg", caption: "One of my favourite little moments", date: "June 2026" },
  { file: "IMG_20260612_172449.jpg", caption: "Us, just as we are", date: "June 2026" },
  { file: "IMG_20260612_173353.jpg", caption: "A moment I’m keeping", date: "June 2026" },
  { file: "IMG_20260612_174405.jpg", caption: "My favourite company", date: "June 2026" },
  { file: "IMG_20260629_192421.jpg", caption: "A little snapshot of us", date: "June 2026" },
  { file: "IMG_20260711_181321.jpg", caption: "One for the memory book", date: "July 2026" },
  { file: "IMG_20260721_210107.jpg", caption: "Just happy to be here with you", date: "July 2026" },
  { file: "IMG_20260724_162536.jpg", caption: "A favourite face, a favourite day", date: "July 2026" },
  { file: "IMG_20260724_193913.jpg", caption: "My kind of picture-perfect", date: "July 2026" },
  { file: "IMG-20260820-WA0029.jpg", caption: "A little piece of our story", date: "August 2026" },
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
  opening.classList.add("is-leaving");
  site.inert = false;
  site.classList.add("is-visible");
  window.setTimeout(() => {
    opening.hidden = true;
    site.querySelector("#home").focus({ preventScroll: true });
  }, 1050);
}

goldenBox.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  opening.classList.add("is-celebrating");
  createBurst();
  celebrationTimer = window.setTimeout(enterCelebration, 3400);
});

enterButton.addEventListener("click", enterCelebration);
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Render the provided local photos. Replace a filename or caption here to personalize a card.
const photoGrid = document.querySelector("#photo-grid");
const photoPath = (file) => `ruth-pictures/${encodeURIComponent(file)}`;

memories.forEach((memory, index) => {
  const figure = document.createElement("figure");
  figure.className = "photo-card";
  figure.innerHTML = `
    <button class="photo-button" type="button" data-photo-index="${index}" aria-label="View photo: ${memory.caption}, ${memory.date}">
      <img src="${photoPath(memory.file)}" alt="${memory.caption}" loading="lazy" decoding="async">
      <span class="photo-zoom" aria-hidden="true">↗</span>
    </button>
    <figcaption><span class="photo-caption">${memory.caption}</span><span class="photo-date">${memory.date}</span></figcaption>
  `;
  photoGrid.append(figure);
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxDate = document.querySelector("#lightbox-date");
let activePhoto = 0;

function showPhoto(index) {
  activePhoto = (index + memories.length) % memories.length;
  const memory = memories[activePhoto];
  lightboxImage.src = photoPath(memory.file);
  lightboxImage.alt = memory.caption;
  lightboxCaption.textContent = memory.caption;
  lightboxDate.textContent = memory.date;
}

photoGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-photo-index]");
  if (!button) return;
  showPhoto(Number(button.dataset.photoIndex));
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

document.querySelectorAll(".note-card").forEach((card) => {
  card.addEventListener("click", () => {
    const isOpen = card.getAttribute("aria-pressed") === "true";
    card.setAttribute("aria-pressed", String(!isOpen));
  });
});

// A quiet, original ambient chord loop; audio starts only after the visitor taps the music button.
const musicToggle = document.querySelector("#music-toggle");
let audioContext;
let musicMaster;
let musicTimer;
let noteIndex = 0;
const chordNotes = [
  [261.63, 329.63, 392, 523.25],
  [220, 261.63, 329.63, 440],
  [174.61, 220, 261.63, 349.23],
  [196, 246.94, 293.66, 392]
];

function playTone(frequency, start, duration, volume) {
  const oscillator = audioContext.createOscillator();
  const toneGain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  toneGain.gain.setValueAtTime(0.0001, start);
  toneGain.gain.exponentialRampToValueAtTime(volume, start + 0.7);
  toneGain.gain.setTargetAtTime(0.0001, start + duration, 1.5);
  oscillator.connect(toneGain);
  toneGain.connect(musicMaster);
  oscillator.start(start);
  oscillator.stop(start + duration + 6);
  oscillator.addEventListener("ended", () => {
    oscillator.disconnect();
    toneGain.disconnect();
  }, { once: true });
}

function playChord() {
  if (!audioContext || audioContext.state !== "running") return;
  const now = audioContext.currentTime;
  chordNotes[noteIndex % chordNotes.length].forEach((frequency, index) => {
    playTone(frequency, now + index * 0.34, 5.5, index === 0 ? 0.045 : 0.023);
  });
  noteIndex += 1;
}

async function startMusic() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    musicToggle.setAttribute("aria-label", "Background music is not supported in this browser");
    return;
  }
  audioContext = audioContext || new AudioContextConstructor();
  await audioContext.resume();
  musicMaster = audioContext.createGain();
  musicMaster.gain.value = 0.55;
  musicMaster.connect(audioContext.destination);
  noteIndex = 0;
  playChord();
  musicTimer = window.setInterval(playChord, 5200);
  musicToggle.setAttribute("aria-pressed", "true");
  musicToggle.setAttribute("aria-label", "Pause soft background music");
}

async function stopMusic() {
  window.clearInterval(musicTimer);
  musicTimer = undefined;
  if (musicMaster && audioContext) {
    const masterToStop = musicMaster;
    musicMaster.gain.setTargetAtTime(0.0001, audioContext.currentTime, 0.18);
    window.setTimeout(() => {
      masterToStop.disconnect();
      if (musicMaster === masterToStop) musicMaster = undefined;
    }, 850);
  }
  musicToggle.setAttribute("aria-pressed", "false");
  musicToggle.setAttribute("aria-label", "Play soft background music");
}

musicToggle.addEventListener("click", async () => {
  if (musicToggle.getAttribute("aria-pressed") === "true") {
    await stopMusic();
    return;
  }
  try {
    await startMusic();
  } catch (error) {
    musicToggle.setAttribute("aria-label", "Could not start background music");
    console.error("Could not start background music.", error);
  }
});
