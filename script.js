// Canciones de la carpeta Web-Proyecto--1--NO-TOCAR
const tracks = [
  {
    title: "Electric Dreams",
    artist: "Local Library",
    src: encodeURI("Electric Dreams.mp3"),
    gradient: "linear-gradient(135deg, #ff4ecd 0%, #6d28d9 100%)"
  },
  {
    title: "Electric Space",
    artist: "Local Library",
    src: encodeURI("Electric Space.mp3"),
    gradient: "linear-gradient(135deg, #3b82f6 0%, #7e22ce 100%)"
  },
  {
    title: "Hip-Hop Shrine",
    artist: "Local Library",
    src: encodeURI("Hip-Hop Shrine.mp3"),
    gradient: "linear-gradient(135deg, #f97316 0%, #be123c 100%)"
  },
  {
    title: "Intermission",
    artist: "Local Library",
    src: encodeURI("Intermission.mp3"),
    gradient: "linear-gradient(135deg, #06b6d4 0%, #1e3a8a 100%)"
  },
  {
    title: "Intermission Origin",
    artist: "Local Library",
    src: encodeURI("Intermission-origin.mp3"),
    gradient: "linear-gradient(135deg, #10b981 0%, #0f766e 100%)"
  },
  {
    title: "Modern Hip-Hop",
    artist: "Local Library",
    src: encodeURI("Modern Hip-Hop.mp3"),
    gradient: "linear-gradient(135deg, #eab308 0%, #b45309 100%)"
  },
  {
    title: "Slayring",
    artist: "Local Library",
    src: encodeURI("Slayring.mp3"),
    gradient: "linear-gradient(135deg, #ec4899 0%, #831843 100%)"
  },
  {
    title: "Stuck In The Trap",
    artist: "Local Library",
    src: encodeURI("Stuck In The Trap.mp3"),
    gradient: "linear-gradient(135deg, #a855f7 0%, #312e81 100%)"
  },
  {
    title: "Techno Ghost",
    artist: "Local Library",
    src: encodeURI("Techno Ghost.mp3"),
    gradient: "linear-gradient(135deg, #14b8a6 0%, #111827 100%)"
  }
];

const audio = new Audio();
audio.preload = "metadata";

// Referencias DOM
const dynamicIsland = document.getElementById("dynamicIsland");
const islandExpanded = document.getElementById("islandExpanded");
const lockscreenClock = document.getElementById("lockscreenClock");
const iphoneScreen = document.getElementById("iphoneScreen");
const wallpaperLayer = document.getElementById("wallpaperLayer");

const miniCover = document.getElementById("miniCover");
const compactTitle = document.getElementById("compactTitle");
const albumArt = document.getElementById("albumArt");
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");

const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");
const progressBar = document.getElementById("progressBar");
const progressFill = document.getElementById("progressFill");

const prevBtn = document.getElementById("prevBtn");
const playPauseBtn = document.getElementById("playPauseBtn");
const nextBtn = document.getElementById("nextBtn");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");

const powerBtn = document.getElementById("powerBtn");
const volUpBtn = document.getElementById("volUpBtn");
const volDownBtn = document.getElementById("volDownBtn");
const volumeHud = document.getElementById("volumeHud");
const volumeHudFill = document.getElementById("volumeHudFill");

const statusClock = document.getElementById("statusClock");
const lockTime = document.getElementById("lockTime");
const lockDate = document.getElementById("lockDate");
const swatches = document.querySelectorAll(".swatch");
const wpButtons = document.querySelectorAll(".wp-btn");
const customWallpaperInput = document.getElementById("customWallpaperInput");

// Selector de canciones dentro de la Dynamic Island
const trackSelect = document.createElement("select");
trackSelect.setAttribute("aria-label", "Seleccionar canción");
trackSelect.style.cssText = `
  margin-top: 4px;
  width: 100%;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 10px;
  padding: 4px 8px;
  font-size: 0.7rem;
  font-family: inherit;
  outline: none;
  cursor: pointer;
`;

tracks.forEach((t, idx) => {
  const opt = document.createElement("option");
  opt.value = idx;
  opt.textContent = `${idx + 1}. ${t.title}`;
  opt.style.background = "#14141c";
  opt.style.color = "#ffffff";
  trackSelect.appendChild(opt);
});

const controlsRow = document.querySelector(".controls-row");
if (islandExpanded && controlsRow) {
  islandExpanded.insertBefore(trackSelect, controlsRow);
}

let currentTrackIndex = 0;
let isExpanded = false;
let hudTimeout = null;

audio.volume = 0.7;

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function loadTrack(index, autoPlay = false) {
  currentTrackIndex = (index + tracks.length) % tracks.length;
  const track = tracks[currentTrackIndex];

  audio.src = track.src;
  audio.load();

  compactTitle.textContent = track.title;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  miniCover.style.background = track.gradient;
  albumArt.style.background = track.gradient;
  trackSelect.value = String(currentTrackIndex);

  currentTimeEl.textContent = "0:00";
  totalTimeEl.textContent = "0:00";
  progressFill.style.width = "0%";

  if (autoPlay) {
    audio.play().catch(() => syncPlayState(false));
  }
}

function syncPlayState(playing) {
  dynamicIsland.classList.toggle("playing", playing);
  playIcon.classList.toggle("hidden", playing);
  pauseIcon.classList.toggle("hidden", !playing);
}

function togglePlay() {
  if (!audio.src) loadTrack(currentTrackIndex, false);
  if (audio.paused) {
    audio.play().catch((err) => console.error("Error al reproducir:", err));
  } else {
    audio.pause();
  }
}

audio.addEventListener("play", () => syncPlayState(true));
audio.addEventListener("pause", () => syncPlayState(false));
audio.addEventListener("loadedmetadata", () => {
  totalTimeEl.textContent = formatTime(audio.duration);
});
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = `${pct}%`;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});
audio.addEventListener("ended", () => {
  loadTrack(currentTrackIndex + 1, true);
});

// Expandir / Contraer Dynamic Island
function setExpanded(expand) {
  isExpanded = expand;
  dynamicIsland.classList.toggle("expanded", isExpanded);
  lockscreenClock.classList.toggle("shifted", isExpanded);
}

dynamicIsland.addEventListener("click", (e) => {
  if (!isExpanded) {
    setExpanded(true);
    e.stopPropagation();
  }
});

iphoneScreen.addEventListener("click", (e) => {
  if (iphoneScreen.classList.contains("off")) {
    iphoneScreen.classList.remove("off");
    return;
  }
  if (isExpanded && !dynamicIsland.contains(e.target)) {
    setExpanded(false);
  }
});

// Controles
playPauseBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  togglePlay();
});

prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  loadTrack(currentTrackIndex - 1, !audio.paused);
});

nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  loadTrack(currentTrackIndex + 1, !audio.paused);
});

trackSelect.addEventListener("click", (e) => e.stopPropagation());
trackSelect.addEventListener("change", (e) => {
  e.stopPropagation();
  loadTrack(Number(e.target.value), !audio.paused);
});

progressBar.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!audio.duration) return;
  const rect = progressBar.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  audio.currentTime = ratio * audio.duration;
});

// Botones físicos
powerBtn.addEventListener("click", () => {
  iphoneScreen.classList.toggle("off");
});

function showVolumeHud() {
  volumeHudFill.style.height = `${Math.round(audio.volume * 100)}%`;
  volumeHud.classList.add("visible");
  clearTimeout(hudTimeout);
  hudTimeout = setTimeout(() => {
    volumeHud.classList.remove("visible");
  }, 1500);
}

volUpBtn.addEventListener("click", () => {
  audio.volume = Math.min(1, +(audio.volume + 0.1).toFixed(2));
  showVolumeHud();
});

volDownBtn.addEventListener("click", () => {
  audio.volume = Math.max(0, +(audio.volume - 0.1).toFixed(2));
  showVolumeHud();
});

// Cambio de acabado metálico
swatches.forEach((btn) => {
  btn.addEventListener("click", () => {
    swatches.forEach((s) => s.classList.remove("active"));
    btn.classList.add("active");
    document.body.setAttribute("data-theme", btn.dataset.theme);
  });
});

// Cambio de fondo predefinido
wpButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    wpButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Quitar imagen subida si había una y volver al tema dinámico
    wallpaperLayer.classList.remove("has-custom-image");
    wallpaperLayer.style.backgroundImage = "";
    document.body.setAttribute("data-wallpaper", btn.dataset.wp);
  });
});

// Subir foto personalizada desde el PC como fondo del iPhone
customWallpaperInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    wpButtons.forEach((b) => b.classList.remove("active"));
    wallpaperLayer.classList.add("has-custom-image");
    wallpaperLayer.style.backgroundImage = `url("${event.target.result}")`;
  };
  reader.readAsDataURL(file);
});

// Reloj en tiempo real
function updateRealClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const formattedTime = `${hours}:${minutes}`;

  statusClock.textContent = formattedTime;
  lockTime.textContent = formattedTime;

  const dateText = now.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });
  lockDate.textContent = dateText.charAt(0).toUpperCase() + dateText.slice(1);
}

// Inicialización
loadTrack(0, false);
updateRealClock();
setInterval(updateRealClock, 15000);