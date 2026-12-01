// Canciones subidas al repositorio Iphone-14-PRO 
const tracks = [
  {
    title: "Electric Dreams",
    artist: "Local Library",
    file: "Electric Dreams.mp3",
    gradient: "linear-gradient(135deg, #ff4ecd 0%, #6d28d9 100%)"
  },
  {
    title: "Intermission",
    artist: "Local Library",
    file: "Intermission.mp3",
    gradient: "linear-gradient(135deg, #06b6d4 0%, #1e3a8a 100%)"
  },
  {
    title: "Slayring",
    artist: "Local Library",
    file: "Slayring.mp3",
    gradient: "linear-gradient(135deg, #ec4899 0%, #831843 100%)"
  },
  {
    title: "Techno Ghost",
    artist: "Local Library",
    file: "Techno Ghost.mp3",
    gradient: "linear-gradient(135deg, #14b8a6 0%, #111827 100%)"
  }
];

// Referencias DOM
const audio = document.getElementById("audioPlayer");
const dynamicIsland = document.getElementById("dynamicIsland");
const islandExpanded = document.getElementById("islandExpanded");
const lockscreenClock = document.getElementById("lockscreenClock");
const iphoneScreen = document.getElementById("iphoneScreen");
const wallpaperLayer = document.getElementById("wallpaperLayer");
const hintPill = document.getElementById("hintPill");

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

// Fila con selector de pista + botón para cargar MP3 local manualmente si hace falta
const selectorRow = document.createElement("div");
selectorRow.style.cssText = "display:flex; gap:6px; align-items:center; margin-top:4px;";

const trackSelect = document.createElement("select");
trackSelect.setAttribute("aria-label", "Seleccionar canción");
trackSelect.style.cssText = `
  flex: 1;
  min-width: 0;
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 10px;
  padding: 4px 8px;
  font-size: 0.7rem;
  font-family: inherit;
  outline: none;
  cursor: pointer;
`;

const loadMp3Label = document.createElement("label");
loadMp3Label.title = "Cargar archivos MP3 desde carpeta";
loadMp3Label.textContent = "+ MP3";
loadMp3Label.style.cssText = `
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  padding: 4px 8px;
  font-size: 0.66rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
`;

const mp3FileInput = document.createElement("input");
mp3FileInput.type = "file";
mp3FileInput.accept = "audio/*";
mp3FileInput.multiple = true;
mp3FileInput.hidden = true;
loadMp3Label.appendChild(mp3FileInput);

selectorRow.appendChild(trackSelect);
selectorRow.appendChild(loadMp3Label);

const controlsRow = document.querySelector(".controls-row");
if (islandExpanded && controlsRow) {
  islandExpanded.insertBefore(selectorRow, controlsRow);
}

function renderTrackOptions() {
  trackSelect.innerHTML = "";
  tracks.forEach((t, idx) => {
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = `${idx + 1}. ${t.title}`;
    opt.style.background = "#14141c";
    opt.style.color = "#ffffff";
    trackSelect.appendChild(opt);
  });
}

renderTrackOptions();

let currentTrackIndex = 0;
let isExpanded = false;
let hudTimeout = null;

audio.volume = 0.8;

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function showStatusMessage(msg) {
  if (hintPill) hintPill.textContent = msg;
}

function loadTrack(index, autoPlay = false) {
  currentTrackIndex = (index + tracks.length) % tracks.length;
  const track = tracks[currentTrackIndex];

  audio.src = track.blobUrl ? track.blobUrl : `./${encodeURI(track.file)}`;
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
    playCurrentAudio();
  }
}

function syncPlayState(playing) {
  dynamicIsland.classList.toggle("playing", playing);
  playIcon.classList.toggle("hidden", playing);
  pauseIcon.classList.toggle("hidden", !playing);
}

function playCurrentAudio() {
  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        syncPlayState(true);
        showStatusMessage(`Reproduciendo: ${tracks[currentTrackIndex].title}`);
      })
      .catch((err) => {
        syncPlayState(false);
        console.error("Error al reproducir:", err);
        showStatusMessage(`No se pudo abrir "${tracks[currentTrackIndex].file}". Prueba con "+ MP3".`);
      });
  }
}

function togglePlay() {
  if (!audio.src) {
    loadTrack(currentTrackIndex, false);
  }
  if (audio.paused) {
    playCurrentAudio();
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

audio.addEventListener("error", () => {
  syncPlayState(false);
  const failedFile = tracks[currentTrackIndex]?.file || "audio";
  showStatusMessage(`Archivo no encontrado: ${failedFile} (usa "+ MP3" o revisa el nombre)`);
});

loadMp3Label.addEventListener("click", (e) => e.stopPropagation());
mp3FileInput.addEventListener("change", (e) => {
  e.stopPropagation();
  const files = Array.from(e.target.files || []);
  if (!files.length) return;

  tracks.length = 0;
  files.forEach((f, idx) => {
    const cleanName = f.name.replace(/\.[^/.]+$/, "");
    tracks.push({
      title: cleanName,
      artist: "Archivo Local",
      file: f.name,
      blobUrl: URL.createObjectURL(f),
      gradient: `linear-gradient(135deg, hsl(${(idx * 47) % 360}, 85%, 55%), hsl(${(idx * 47 + 65) % 360}, 75%, 35%))`
    });
  });

  renderTrackOptions();
  loadTrack(0, true);
});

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

selectorRow.addEventListener("click", (e) => e.stopPropagation());
trackSelect.addEventListener("change", (e) => {
  e.stopPropagation();
  loadTrack(Number(e.target.value), true);
});

progressBar.addEventListener("click", (e) => {
  e.stopPropagation();
  if (!audio.duration) return;
  const rect = progressBar.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  audio.currentTime = ratio * audio.duration;
});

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

swatches.forEach((btn) => {
  btn.addEventListener("click", () => {
    swatches.forEach((s) => s.classList.remove("active"));
    btn.classList.add("active");
    document.body.setAttribute("data-theme", btn.dataset.theme);
  });
});

wpButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    wpButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    wallpaperLayer.classList.remove("has-custom-image");
    wallpaperLayer.style.backgroundImage = "";
    document.body.setAttribute("data-wallpaper", btn.dataset.wp);
  });
});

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

loadTrack(0, false);
updateRealClock();
setInterval(updateRealClock, 15000);
