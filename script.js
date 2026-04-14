/* ═══════════════════════════════════════════════════
   DARK AESTHETIC PORTFOLIO — MAIN SCRIPT
   ═══════════════════════════════════════════════════ */

/* ── LYRICS DATA ── */
const LYRICS = [
  { time: 0,   lines: ['♪ Instrumen sedang memutar', 'Nikmati musiknya...', ''] },
  { time: 5,   lines: ['Melodi mengalir pelan', 'Membawa rasa yang dalam', '...'] },
  { time: 12,  lines: ['Nada demi nada bersatu', 'Dalam harmoni yang indah', '♪'] },
  { time: 20,  lines: ['Suara yang mengalun lembut', 'Menyentuh setiap sudut hati', '...'] },
  { time: 28,  lines: ['Ritme yang terus berdenyut', 'Mengikuti detak semesta', '♪'] },
  { time: 36,  lines: ['Musik adalah bahasa jiwa', 'Tanpa kata namun bermakna', '...'] },
  { time: 44,  lines: ['Setiap nada adalah cerita', 'Yang tertulis dalam waktu', '♪'] },
  { time: 52,  lines: ['Biarkan melodi membawamu', 'Ke tempat yang damai', '...'] },
  { time: 60,  lines: ['Di sini, dalam keheningan', 'Musik berbicara keras', '♪'] },
  { time: 68,  lines: ['Irama yang tak pernah berhenti', 'Seperti ombak di lautan', '...'] },
  { time: 76,  lines: ['Harmoni yang sempurna', 'Terlahir dari ketulusan', '♪'] },
];

/* ─── GALLERY LIST — dari folder ./foto/ ─── */
const GALLERY_LIST = [
  './foto/satu.jpg',
  './foto/dua.jpg',
  './foto/tiga.jpg',
  './foto/empat.jpg',
  './foto/lima.jpg',
  './foto/enam.jpg'
];

/* ─── VIDEO LIST — dari folder ./video/ ─── */
const VIDEO_LIST = [
  './video/satu.mp4',
  './video/dua.mp4',
  './video/tiga.mp4',
  './video/empat.mp4',
];

/* ─── BURGER MENU ─── */
document.querySelector('.menu-burger').addEventListener('click', function() {
  this.classList.toggle('open');
});
document.addEventListener('click', function(e) {
  const burger = document.querySelector('.menu-burger');
  if (burger && !burger.contains(e.target) && !e.target.closest('.menu-burger-dropdown')) {
    burger.classList.remove('open');
  }
});

/* ─── VIDEO MANAGEMENT ─── */
let currentVideoIndex = 0;
let isVideoPlaying = false;
let isMuted = false;

const mainVideo     = document.getElementById('mainVideo');
const vidPlayIcon   = document.getElementById('vidPlayIcon');
const ctrlPlayBtn   = document.getElementById('ctrlPlayBtn');
const videoProgress = document.getElementById('videoProgress');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl   = document.getElementById('totalTime');
const videoLabel    = document.getElementById('videoLabel');
const videoPlaceholder = document.getElementById('videoPlaceholder');
const videoVolume   = document.getElementById('videoVolume');

function loadVideo(index) {
  currentVideoIndex = index;
  mainVideo.src = VIDEO_LIST[index];
  mainVideo.volume = videoVolume.value / 100;
  videoLabel.textContent = `Video ${index + 1} / ${VIDEO_LIST.length}`;
  document.querySelectorAll('.page-btn').forEach((btn, i) => {
    if (!btn.classList.contains('prev-btn') && !btn.classList.contains('next-btn')) {
      btn.classList.toggle('active', i - 1 === index);
    }
  });
  mainVideo.load();
  videoPlaceholder.classList.remove('show');
}

function handleVideoError(el) {
  videoPlaceholder.classList.add('show');
}

function toggleVideoPlay() {
  if (mainVideo.paused) {
    mainVideo.play().then(() => {
      isVideoPlaying = true;
      pauseInstrumentForMedia();
      updatePlayBtns();
    }).catch(() => videoPlaceholder.classList.add('show'));
  } else {
    mainVideo.pause();
    isVideoPlaying = false;
    resumeInstrumentIfNoMedia();
    updatePlayBtns();
  }
}

function updatePlayBtns() {
  const icon = isVideoPlaying
    ? '<rect x="5" y="3" width="4" height="18"/><rect x="15" y="3" width="4" height="18"/>'
    : '<polygon points="5,3 19,12 5,21"/>';
  if (vidPlayIcon) vidPlayIcon.innerHTML = icon;
  if (ctrlPlayBtn) ctrlPlayBtn.textContent = isVideoPlaying ? '⏸' : '▶';
}

function skipVideo(secs) {
  mainVideo.currentTime = Math.max(0, Math.min(mainVideo.duration || 0, mainVideo.currentTime + secs));
}
function seekVideo(val) {
  if (mainVideo.duration) mainVideo.currentTime = (val / 100) * mainVideo.duration;
}
function setVideoVolume(val) {
  mainVideo.volume = val / 100;
  isMuted = val == 0;
  document.getElementById('muteBtn').textContent = isMuted ? '🔇' : '🔊';
}
function toggleMute() {
  isMuted = !isMuted;
  mainVideo.muted = isMuted;
  document.getElementById('muteBtn').textContent = isMuted ? '🔇' : '🔊';
}
function nextVideo() {
  currentVideoIndex = (currentVideoIndex + 1) % VIDEO_LIST.length;
  loadVideo(currentVideoIndex);
}
function prevVideo() {
  currentVideoIndex = (currentVideoIndex - 1 + VIDEO_LIST.length) % VIDEO_LIST.length;
  loadVideo(currentVideoIndex);
}
function goToVideo(index) { loadVideo(index); }
function toggleFullscreen() {
  const container = document.getElementById('videoContainer');
  if (!document.fullscreenElement) {
    container.requestFullscreen?.() || container.webkitRequestFullscreen?.();
  } else {
    document.exitFullscreen?.() || document.webkitExitFullscreen?.();
  }
}
function toggleMiniPlayer() {
  if (document.pictureInPictureElement) {
    document.exitPictureInPicture();
  } else if (mainVideo.requestPictureInPicture) {
    mainVideo.requestPictureInPicture().catch(() => {});
  }
}

mainVideo.addEventListener('timeupdate', () => {
  if (mainVideo.duration) {
    videoProgress.value = (mainVideo.currentTime / mainVideo.duration) * 100;
    currentTimeEl.textContent = formatTime(mainVideo.currentTime);
  }
});
mainVideo.addEventListener('loadedmetadata', () => {
  totalTimeEl.textContent = formatTime(mainVideo.duration);
});
mainVideo.addEventListener('ended', () => {
  isVideoPlaying = false; updatePlayBtns(); resumeInstrumentIfNoMedia();
});
mainVideo.addEventListener('error', () => { videoPlaceholder.classList.add('show'); });
mainVideo.addEventListener('play', () => {
  isVideoPlaying = true; pauseInstrumentForMedia(); updatePlayBtns();
});
mainVideo.addEventListener('pause', () => {
  isVideoPlaying = false; resumeInstrumentIfNoMedia(); updatePlayBtns();
});

/* ─── AUDIO PLAYER ─── */
const mainAudio     = document.getElementById('mainAudio');
const audioProgress = document.getElementById('audioProgress');
const audioCur      = document.getElementById('audioCur');
const audioTotal    = document.getElementById('audioTotal');
const audioPlayBtn  = document.getElementById('audioPlayBtn');
const audioVinyl    = document.getElementById('audioVinyl');
const bbVinyl       = document.getElementById('bbVinyl');
const bbProgress    = document.getElementById('bbProgress');
const bbPlayBtn     = document.getElementById('bbPlayBtn');

let isAudioPlaying = false;
let isRepeat = false;
let isShuffle = false;
let currentLyricIndex = 0;

mainAudio.volume = 0.7;

function toggleAudioPlay() {
  if (mainAudio.paused) {
    mainAudio.play().then(() => {
      isAudioPlaying = true;
      pauseInstrumentForMedia();
      audioPlayBtn.textContent = '⏸';
      bbPlayBtn.textContent = '⏸';
      audioVinyl.classList.add('spinning');
      bbVinyl.classList.add('spinning');
    }).catch(e => console.log('Audio play error:', e));
  } else {
    mainAudio.pause();
    isAudioPlaying = false;
    audioPlayBtn.textContent = '▶';
    bbPlayBtn.textContent = '▶';
    audioVinyl.classList.remove('spinning');
    bbVinyl.classList.remove('spinning');
    resumeInstrumentIfNoMedia();
  }
}

function audioSkip(secs) {
  mainAudio.currentTime = Math.max(0, Math.min(mainAudio.duration || 0, mainAudio.currentTime + secs));
}
function seekAudio(val) {
  if (mainAudio.duration) mainAudio.currentTime = (val / 100) * mainAudio.duration;
}
function syncBbSeek(val) { seekAudio(val); audioProgress.value = val; }
function setAudioVolume(val) {
  mainAudio.volume = val / 100;
  document.getElementById('audioVolume').value = val;
  document.getElementById('bbVolume').value = val;
}
function toggleRepeat() {
  isRepeat = !isRepeat;
  mainAudio.loop = isRepeat;
  document.getElementById('repeatBtn').classList.toggle('active', isRepeat);
}
function toggleShuffle() {
  isShuffle = !isShuffle;
  document.getElementById('shuffleBtn').classList.toggle('active', isShuffle);
}

mainAudio.addEventListener('timeupdate', () => {
  if (mainAudio.duration) {
    const pct = (mainAudio.currentTime / mainAudio.duration) * 100;
    audioProgress.value = pct;
    bbProgress.value = pct;
    audioCur.textContent = formatTime(mainAudio.currentTime);
    updateLyrics(mainAudio.currentTime);
  }
});
mainAudio.addEventListener('loadedmetadata', () => {
  audioTotal.textContent = formatTime(mainAudio.duration);
});
mainAudio.addEventListener('ended', () => {
  isAudioPlaying = false;
  audioPlayBtn.textContent = '▶';
  bbPlayBtn.textContent = '▶';
  audioVinyl.classList.remove('spinning');
  bbVinyl.classList.remove('spinning');
  resumeInstrumentIfNoMedia();
});

/* ─── LYRICS ─── */
function updateLyrics(currentTime) {
  let activeIdx = 0;
  for (let i = 0; i < LYRICS.length; i++) {
    if (currentTime >= LYRICS[i].time) activeIdx = i;
  }
  if (activeIdx !== currentLyricIndex) { currentLyricIndex = activeIdx; renderLyrics(activeIdx); }
}
function renderLyrics(idx) {
  const prev = LYRICS[idx - 1] || { lines: ['', '', ''] };
  const curr = LYRICS[idx];
  const next = LYRICS[idx + 1] || { lines: ['', '', ''] };
  document.getElementById('lyric0').textContent = prev.lines[1] || '';
  document.getElementById('lyric1').textContent = curr.lines[1] || '';
  document.getElementById('lyric2').textContent = next.lines[1] || '';
}

/* ─── INSTRUMENT (BG AUDIO) ─── */
const instrAudio = document.getElementById('instrumentAudio');
let instrPlaying = false;
let instrWasPlaying = false;

instrAudio.src = './Instrument default/instrument.mp3';
instrAudio.volume = 0.4;

/* Auto-start instrument on first interaction */
function tryAutoPlayInstrument() {
  if (!instrPlaying && mainAudio.paused && mainVideo.paused) {
    instrAudio.play().then(() => {
      instrPlaying = true;
    }).catch(() => {});
  }
}

/* Try autoplay immediately (works if browser allows) */
window.addEventListener('load', () => {
  instrAudio.play().then(() => {
    instrPlaying = true;
  }).catch(() => {
    /* Fallback: play on first click */
    document.addEventListener('click', function startInstr() {
      tryAutoPlayInstrument();
      document.removeEventListener('click', startInstr);
    }, { once: true });
  });
});

function pauseInstrumentForMedia() {
  if (!instrAudio.paused) {
    instrAudio.pause();
    instrWasPlaying = true;
  }
}

function resumeInstrumentIfNoMedia() {
  if (instrWasPlaying && mainAudio.paused && mainVideo.paused) {
    instrAudio.play().then(() => {
      instrPlaying = true;
      instrWasPlaying = false;
    }).catch(() => {});
  }
}

/* ─── LYRA / IFRAME MEDIA PAUSE DETECTION ─── */
let musicSectionVisible = false;
const musicSection = document.getElementById('music');
if (musicSection) {
  const obs = new IntersectionObserver(entries => {
    musicSectionVisible = entries[0].isIntersecting;
    if (musicSectionVisible && mainAudio.paused && mainVideo.paused) {
      pauseInstrumentForMedia(); // Pause instr saat scroll ke music/Lyra
    } else if (!musicSectionVisible) {
      resumeInstrumentIfNoMedia();
    }
  }, { threshold: 0.1 });
  obs.observe(musicSection);
}

window.addEventListener('message', function(event) {
  if (!event.origin.includes('lyramusic.app')) return;
  try {
    const data = event.data;
    // Lyra postMessage detection (generic)
    if (data && (data.playing || data.state === 'playing')) {
      pauseInstrumentForMedia();
    } else if (data && data.paused) {
      resumeInstrumentIfNoMedia();
    }
  } catch(e) {}
});

/* Enable Lyra interaction */
window.addEventListener('DOMContentLoaded', () => {
  const lyraFrame = document.getElementById('ytEmbed');
  if (lyraFrame) {
    lyraFrame.addEventListener('load', () => {
      // Request any API if available
      try {
        lyraFrame.contentWindow.postMessage({ event: 'listening' }, '*');
      } catch(e) {}
    });
  }
});

/* ─── LIGHTBOX ─── */
function openLightbox(src, alt) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxImg').alt = alt;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

/* ─── HELPERS ─── */
function formatTime(secs) {
  if (!secs || isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/* ─── INIT ─── */
window.addEventListener('DOMContentLoaded', () => {
  loadVideo(0);
  renderLyrics(0);

  /* Dynamic gallery from GALLERY_LIST */
  const galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid) {
    galleryGrid.innerHTML = '';
    const sizes = ['large', '', '', '', '', ''];
    GALLERY_LIST.forEach((src, idx) => {
      const div = document.createElement('div');
      div.className = `gallery-item ${sizes[idx] || ''}`;
      div.onclick = () => openLightbox(src, `Foto ${idx + 1}`);
      div.innerHTML = `
        <img src="${src}" alt="Foto ${idx + 1}"
          onerror="this.src='https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80'" />
        <div class="gallery-overlay"><span>↗</span></div>`;
      galleryGrid.appendChild(div);
    });
  }

  /* Keyboard shortcuts */
  document.addEventListener('keydown', e => {
    const tag = document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    switch(e.code) {
      case 'Space': e.preventDefault(); toggleAudioPlay(); break;
      case 'ArrowRight': audioSkip(10); break;
      case 'ArrowLeft': audioSkip(-10); break;
      case 'KeyM': toggleMute(); break;
    }
  });

  /* NAV scroll highlight */
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-glass-pill a');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const match = document.querySelector(`.nav-glass-pill a[href="#${entry.target.id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => obs.observe(s));

  /* Animate sections on scroll */
  const fadeEls = document.querySelectorAll('.section-header, .profile-container, .video-player-wrap, .music-layout, .gallery-grid');
  const fadeObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });
  fadeEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    fadeObs.observe(el);
  });
});