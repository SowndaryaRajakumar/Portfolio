// ============================================================
// METRO MAIN — Core Orchestrator
// Navigation, Keyboard, Arrival Board, Easter Eggs, Counter
// ============================================================

(function() {
  'use strict';

  let currentIdx = 0;
  let particleInterval = null;
  let skillBarsAnimated = new Set();
  let easterEggUnlocked = false;
  const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','k'];
  let konamiIdx = 0;

  // ── INIT ── //
  document.addEventListener('DOMContentLoaded', () => {
    buildAllStations();
    updateArrivalBoard();
    setupEventListeners();
    setupKeyboard();

    // Show loader then boot
    const loader = document.getElementById('loader');
    setTimeout(() => {
      loader.classList.add('hidden');
      MetroMap.init();
      activateStation(0, true);
      // Init audio on first interaction
      document.addEventListener('click', () => MetroAudio.init(), { once: true });
      document.addEventListener('keydown', () => MetroAudio.init(), { once: true });

      // Ticket intro (first visit)
      if (window.MetroTicket && typeof window.MetroTicket.showTicketIfNeeded === 'function') {
        window.MetroTicket.showTicketIfNeeded();
      }
    }, 2800);
  });

  // ── BUILD ALL STATION HTML ── //
  function buildAllStations() {
    const container = document.getElementById('stationContainer');
    const stations = window.STATIONS;
    const renderers = window.STATION_RENDERERS;

    container.innerHTML = stations.map(st => renderers[st.id]()).join('');
  }

  // ── ACTIVATE STATION ── //
  function activateStation(idx, instant = false) {
    const stations = window.STATIONS;
    const all = document.querySelectorAll('.station');

    // Deactivate all
    all.forEach(el => el.classList.remove('active', 'entering', 'exiting'));

    // Activate target
    const target = document.getElementById(`station-${stations[idx].id}`);
    if (!target) return;

    if (instant) {
      target.classList.add('active');
    } else {
      target.classList.add('active', 'entering');
      setTimeout(() => target.classList.remove('entering'), 700);
    }

    // Update UI
    currentIdx = idx;
    const st = stations[idx];

    document.getElementById('currentStationLabel').textContent = st.name + ' STATION';
    MetroMap.setStation(idx);
    MetroMap.animateTrainTo(idx / (stations.length - 1));
    MetroTrain.updateStationSign(st, idx, stations.length);
    updateNavButtons();
    updateArrivalBoard();

      // Station-specific post-activation
    setTimeout(() => onStationActivated(st.id), instant ? 50 : 600);
  }

  // ── POST-ACTIVATION HOOKS ── //
  function onStationActivated(id) {
    if (id === 'home') {
      animateCounters();
      startHomeParticles();
    }
    if (id === 'skills') {
      animateSkillBars();
    }
  }

  // ── ANIMATE COUNTERS ── //
  function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseFloat(el.getAttribute('data-count'));
      const isFloat = el.hasAttribute('data-float');
      const dur = 1500;
      const start = performance.now();

      function step(now) {
        const p = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        const val = target * ease;
        el.textContent = isFloat ? val.toFixed(2) : Math.round(val);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = isFloat ? target.toFixed(2) : target;
      }
      requestAnimationFrame(step);
    });
  }

  // ── ANIMATE SKILL BARS ── //
  function animateSkillBars() {
    document.querySelectorAll('.skill-bar').forEach(bar => {
      const pct = bar.getAttribute('data-pct');
      if (!pct) return;
      bar.style.width = '0%';
      setTimeout(() => {
        bar.style.width = pct + '%';
      }, 100);
    });
  }

  // ── HOME PARTICLES ── //
  function startHomeParticles() {
    const container = document.getElementById('homeParticles');
    if (!container) return;
    if (particleInterval) clearInterval(particleInterval);

    particleInterval = setInterval(() => {
      if (currentIdx !== 0) return;
      const p = document.createElement('div');
      p.style.cssText = `
        position:absolute;
        left:${10 + Math.random() * 80}%;
        top:${10 + Math.random() * 80}%;
        width:${2 + Math.random() * 5}px;
        height:${2 + Math.random() * 5}px;
        border-radius:50%;
        background:rgba(212,100,58,${0.1 + Math.random() * 0.3});
        animation: particleFall ${1.5 + Math.random() * 2}s linear forwards;
        pointer-events:none;
      `;
      container.appendChild(p);
      setTimeout(() => p.remove(), 3500);
    }, 300);
  }

  // ── NAVIGATION ── //
  const MetroNav = {
    goTo(idx) {
      const stations = window.STATIONS;
      if (idx < 0 || idx >= stations.length) return;
      if (idx === currentIdx) return;
      if (MetroTrain.getIsTransitioning()) return;

      const dir = idx > currentIdx ? 1 : -1;

      MetroTrain.transition(currentIdx, idx, () => {
        activateStation(idx);
        MetroAudio.playTransitionChime();
      });
    },

    next() { this.goTo(currentIdx + 1); },
    prev() { this.goTo(currentIdx - 1); },
    home() { this.goTo(0); },
  };

  window.MetroNav = MetroNav;

  // ── UPDATE NAV BUTTONS ── //
  function updateNavButtons() {
    const stations = window.STATIONS;
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    prevBtn.disabled = currentIdx === 0;
    nextBtn.disabled = currentIdx === stations.length - 1;
  }

  // ── ARRIVAL BOARD ── //
  function updateArrivalBoard() {
    const stations = window.STATIONS;
    const board = document.getElementById('abEntries');
    if (!board) return;

    // Show next 3 upcoming stations
    const upcoming = [];
    for (let i = currentIdx + 1; i < stations.length && upcoming.length < 3; i++) {
      upcoming.push({ st: stations[i], min: (i - currentIdx) * 2 });
    }

    if (upcoming.length === 0) {
      board.innerHTML = `<div class="ab-entry"><span class="ab-dest" style="color:var(--text3)">END OF LINE</span></div>`;
      return;
    }

    board.innerHTML = upcoming.map(({ st, min }) => `
      <div class="ab-entry">
        <span class="ab-dest">${st.name}</span>
        <span class="ab-time">${min} MIN</span>
        <span class="ab-status">ON TIME</span>
      </div>
    `).join('');
  }

  // ── EVENT LISTENERS ── //
  function setupEventListeners() {
    document.getElementById('prevBtn').addEventListener('click', () => MetroNav.prev());
    document.getElementById('nextBtn').addEventListener('click', () => MetroNav.next());

    document.getElementById('muteBtn').addEventListener('click', () => {
      MetroAudio.init();
      const muted = MetroAudio.toggleMute();
      document.getElementById('muteBtn').textContent = muted ? '🔇' : '🔊';
    });

    document.getElementById('helpBtn').addEventListener('click', () => {
      document.getElementById('helpModal').classList.add('active');
    });

    document.getElementById('closeHelp').addEventListener('click', () => {
      document.getElementById('helpModal').classList.remove('active');
    });

    document.getElementById('helpModal').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) e.currentTarget.classList.remove('active');
    });

    document.getElementById('closeEgg').addEventListener('click', () => {
      document.getElementById('easterEgg').classList.remove('active');
    });
  }

  // ── KEYBOARD ── //
  function setupKeyboard() {
    document.addEventListener('keydown', (e) => {
      // Konami code
      if (e.key === KONAMI[konamiIdx]) {
        konamiIdx++;
        if (konamiIdx === KONAMI.length) {
          konamiIdx = 0;
          triggerEasterEgg();
          return;
        }
      } else {
        konamiIdx = 0;
      }

      // Skip if typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch(e.key) {
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          MetroNav.prev();
          break;
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          MetroNav.next();
          break;
        case '1': MetroNav.goTo(0); break;
        case '2': MetroNav.goTo(1); break;
        case '3': MetroNav.goTo(2); break;
        case '4': MetroNav.goTo(3); break;
        case '5': MetroNav.goTo(4); break;
        case '6': MetroNav.goTo(5); break;
        case '7': MetroNav.goTo(6); break;
        case 'm':
        case 'M':
          MetroAudio.init();
          const muted = MetroAudio.toggleMute();
          document.getElementById('muteBtn').textContent = muted ? '🔇' : '🔊';
          break;
        case 'h':
        case 'H':
          MetroNav.home();
          break;
        case '?':
          document.getElementById('helpModal').classList.add('active');
          break;
        case 'k':
        case 'K':
          triggerEasterEgg();
          break;
        case 'Escape':
          document.getElementById('helpModal').classList.remove('active');
          document.getElementById('easterEgg').classList.remove('active');
          break;
      }
    });
  }

  // ── EASTER EGG ── //
  function triggerEasterEgg() {
    if (easterEggUnlocked) return;
    easterEggUnlocked = true;
    MetroAudio.init();
    MetroAudio.playEasterEgg();

    // Confetti burst
    for (let i = 0; i < 30; i++) {
      setTimeout(() => spawnConfetti(), i * 60);
    }

    document.getElementById('easterEgg').classList.add('active');
  }

  function spawnConfetti() {
    const p = document.createElement('div');
    const colors = ['#d4643a','#e8856a','#f5c3a8','#e8a840','#4a9e6e','#c4855a'];
    p.style.cssText = `
      position:fixed;
      left:${Math.random()*100}%;
      top:-10px;
      width:${6+Math.random()*8}px;
      height:${6+Math.random()*8}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      border-radius:${Math.random()>0.5?'50%':'2px'};
      pointer-events:none;
      z-index:1000;
      animation:confettiFall ${1.5+Math.random()*1.5}s ease-in forwards;
    `;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 3000);
  }

  // Add confetti animation
  const confettiStyle = document.createElement('style');
  confettiStyle.textContent = `
    @keyframes confettiFall {
      to {
        transform: translateY(100vh) rotate(${Math.random()*720}deg);
        opacity: 0;
      }
    }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
  `;
  document.head.appendChild(confettiStyle);

})();
