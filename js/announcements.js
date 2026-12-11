// ============================================================
// METRO ANNOUNCEMENTS — Station intro & (optional) voice
// ============================================================

(function() {
  'use strict';

  const LS_KEY_SPEECH_MUTE = 'sr_voice_muted';

  function getReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function getVoiceMuted() {
    return localStorage.getItem(LS_KEY_SPEECH_MUTE) === '1';
  }

  function setVoiceMuted(v) {
    localStorage.setItem(LS_KEY_SPEECH_MUTE, v ? '1' : '0');
  }

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    if (getVoiceMuted()) return;
    if (document.visibilityState !== 'visible') return;

    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.0;
      u.pitch = 1.0;
      u.volume = 0.85;
      window.speechSynthesis.speak(u);
    } catch (e) {
      // ignore
    }
  }

  function showAnnouncement({ title = '🔊 Attention passengers...', lines = [], stationName = '' }) {
    let host = document.getElementById('announcementOverlay');
    if (!host) {
      host = document.createElement('div');
      host.id = 'announcementOverlay';
      host.className = 'announcement-overlay';
      host.setAttribute('aria-live', 'polite');
      host.setAttribute('role', 'status');
      document.getElementById('metroApp').appendChild(host);

      host.innerHTML = `
        <div class="ann-inner">
          <div class="ann-title" id="annTitle"></div>
          <div class="ann-lines" id="annLines"></div>
        </div>
      `;
    }

    const annTitle = host.querySelector('#annTitle');
    const annLines = host.querySelector('#annLines');

    annTitle.textContent = title;
    annLines.innerHTML = lines.map(l => `<div class="ann-line">${l}</div>`).join('');

    const reduced = getReducedMotion();
    host.classList.remove('active');
    if (!reduced) {
      requestAnimationFrame(() => host.classList.add('active'));
    } else {
      host.classList.add('active');
    }

    clearTimeout(showAnnouncement._t);
    showAnnouncement._t = setTimeout(() => {
      host.classList.remove('active');
    }, reduced ? 1400 : 2400);

    if (stationName) {
      const next = lines.find(Boolean) || '';
      speak(`${title} Next station: ${stationName}. Please mind the gap.`);
    } else {
      const next = lines.join(' ');
      speak(`${title} ${next}`);
    }
  }

  window.MetroAnnouncements = {
    showAnnouncement,
    setVoiceMuted,
    getVoiceMuted,
  };
})();

