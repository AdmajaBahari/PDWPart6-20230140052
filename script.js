/* ═══════════════════════════════════════════════════
   DARK AESTHETIC PORTFOLIO — MAIN SCRIPT
   ═══════════════════════════════════════════════════ */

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

/* ─── INSTRUMENT (BG AUDIO) ─── */
const instrAudio    = document.getElementById('instrumentAudio');
const bbVinyl       = document.getElementById('bbVinyl');
const bbProgress    = document.getElementById('bbProgress');
const bbPlayBtn     = document.getElementById('bbPlayBtn');

let instrPlaying = false;
let instrWasPlaying = false;

instrAudio.volume = 0.4;

/* Auto-start instrument on first interaction */
function tryAutoPlayInstrument() {
  if (!instrPlaying && mainVideo.paused) {
    instrAudio.play().then(() => {
      instrPlaying = true;
      updateInstrUI();
    }).catch(() => {});
  }
}

/* Try autoplay immediately (works if browser allows) */
window.addEventListener('load', () => {
  instrAudio.play().then(() => {
    instrPlaying = true;
    updateInstrUI();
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
    instrPlaying = false;
    instrWasPlaying = true;
    updateInstrUI();
  }
}

function resumeInstrumentIfNoMedia() {
  if (instrWasPlaying && mainVideo.paused) {
    instrAudio.play().then(() => {
      instrPlaying = true;
      instrWasPlaying = false;
      updateInstrUI();
    }).catch(() => {});
  }
}

function updateInstrUI() {
  if (bbPlayBtn) bbPlayBtn.textContent = instrPlaying ? '⏸' : '▶';
  if (bbVinyl) {
    if (instrPlaying) bbVinyl.classList.add('spinning');
    else bbVinyl.classList.remove('spinning');
  }
}

/* ─── BOTTOM BAR controls instrAudio ─── */
function toggleInstrPlay() {
  if (instrAudio.paused) {
    instrAudio.play().then(() => {
      instrPlaying = true;
      instrWasPlaying = false;
      updateInstrUI();
    }).catch(() => {});
  } else {
    instrAudio.pause();
    instrPlaying = false;
    instrWasPlaying = false; // manual pause: don't auto-resume
    updateInstrUI();
  }
}

function instrSkip(secs) {
  instrAudio.currentTime = Math.max(0, Math.min(instrAudio.duration || 0, instrAudio.currentTime + secs));
}

function syncBbSeek(val) {
  if (instrAudio.duration) instrAudio.currentTime = (val / 100) * instrAudio.duration;
}

function setInstrVolume(val) {
  instrAudio.volume = val / 100;
}

instrAudio.addEventListener('timeupdate', () => {
  if (instrAudio.duration && bbProgress) {
    bbProgress.value = (instrAudio.currentTime / instrAudio.duration) * 100;
  }
});

/* ─── SPOTIFY IFRAME — Pause instrument when user interacts ─── */
window.addEventListener('blur', function() {
  setTimeout(() => {
    const active = document.activeElement;
    if (active && active.id === 'spotifyEmbed') {
      pauseInstrumentForMedia();
    }
  }, 100);
});

window.addEventListener('focus', function() {
  if (mainVideo.paused) {
    resumeInstrumentIfNoMedia();
  }
});

/* Spotify postMessage events */
window.addEventListener('message', function(event) {
  if (!event.origin.includes('spotify.com')) return;
  try {
    const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
    if (data && data.type === 'playback_update') {
      if (data.payload && !data.payload.isPaused) {
        pauseInstrumentForMedia();
      } else if (data.payload && data.payload.isPaused) {
        resumeInstrumentIfNoMedia();
      }
    }
  } catch(e) {}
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
      case 'Space': e.preventDefault(); toggleInstrPlay(); break;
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