// ============================================================
// METRO TRAVEL — real travel sequencing helper
// ============================================================

(function() {
  'use strict';

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // Create a lightweight “window scenery” strip that moves during travel.
  function ensureScenery() {
    const train = document.getElementById('trainOverlay');
    if (!train) return null;

    let strip = document.getElementById('windowScenery');
    if (strip) return strip;

    strip = document.createElement('div');
    strip.id = 'windowScenery';
    strip.setAttribute('aria-hidden', 'true');

    // Two-layer strip for parallax-like feel.
    strip.innerHTML = `
      <div class="ws-layer ws-a"></div>
      <div class="ws-layer ws-b"></div>
    `;

    train.appendChild(strip);
    return strip;
  }

  function setSceneryMoving(moving, direction = 1) {
    const strip = ensureScenery();
    if (!strip) return;

    strip.style.setProperty('--ws-dir', direction > 0 ? '1' : '-1');

    if (moving) {
      strip.classList.add('ws-moving');
    } else {
      strip.classList.remove('ws-moving');
    }
  }

  async function travelBetween({ fromIdx, toIdx, durationMs = 2400, onProgress, onDone }) {
    const reduced = prefersReducedMotion();
    const dur = reduced ? 450 : durationMs;

    const dir = toIdx > fromIdx ? 1 : -1;

    // Play whoosh-like ambience via existing transition chime (keeps code small)
    if (window.MetroAudio && typeof window.MetroAudio.playTransitionChime === 'function') {
      // Keep it subtle: only if not muted.
      window.MetroAudio.playTransitionChime();
    }

    setSceneryMoving(true, dir);

    const t0 = performance.now();
    await new Promise(resolve => {
      function tick() {
        const p = Math.min((performance.now() - t0) / dur, 1);
        if (onProgress) onProgress(p);
        if (p >= 1) resolve();
        else requestAnimationFrame(tick);
      }
      tick();
    });

    setSceneryMoving(false, dir);
    if (onDone) onDone();
  }

  window.MetroTravel = {
    travelBetween,
    setSceneryMoving,
  };
})();

