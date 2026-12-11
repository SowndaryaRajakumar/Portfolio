// ============================================================
// METRO TRAIN — Animations, Doors, Sparks, Platform Effects
// ============================================================

const MetroTrain = (() => {
  let isTransitioning = false;

  // ── DOOR CONTROL ── //
  function closeDoors() {
    return new Promise(resolve => {
      const doors = document.getElementById('platformDoors');
      doors.classList.remove('opening');
      doors.classList.add('closing');
      setTimeout(() => {
        doors.classList.add('closed');
        resolve();
      }, 800);
    });
  }

  function openDoors() {
    return new Promise(resolve => {
      const doors = document.getElementById('platformDoors');
      doors.classList.remove('closing', 'closed');
      doors.classList.add('opening');
      setTimeout(() => {
        doors.classList.remove('opening');
        resolve();
      }, 800);
    });
  }

  // ── TRAIN ARRIVAL ── //
  function arriveAtStation(direction = 1) {
    return new Promise(resolve => {
      const train = document.getElementById('trainOverlay');
      // Set initial off-screen position
      train.style.transition = 'none';
      if (direction > 0) {
        train.style.transform = 'translateX(-120%)';
      } else {
        train.style.transform = 'translateX(120%)';
      }

      // Force reflow
      train.offsetHeight;

      // Slide in
      train.style.transition = 'transform 1.0s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      train.style.transform = 'translateX(-15%)';

      createSparks();

      setTimeout(() => {
        train.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        train.style.transform = 'translateX(-5%)';
        setTimeout(resolve, 400);
      }, 900);
    });
  }

  // ── TRAIN DEPARTURE ── //
  function departStation(direction = 1) {
    return new Promise(resolve => {
      const train = document.getElementById('trainOverlay');

      createSparks();

      // Slow start then accelerate
      train.style.transition = 'transform 0.3s ease-in';
      train.style.transform = 'translateX(-20%)';

      setTimeout(() => {
        train.style.transition = 'transform 0.8s cubic-bezier(0.55, 0, 1, 0.45)';
        if (direction > 0) {
          train.style.transform = 'translateX(120%)';
        } else {
          train.style.transform = 'translateX(-120%)';
        }
        setTimeout(resolve, 800);
      }, 300);
    });
  }

  // ── SPARKS ── //
  function createSparks() {
    const container = document.getElementById('trainSparks');
    if (!container) return;

    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const spark = document.createElement('div');
        spark.className = 'spark';
        const tx = (Math.random() - 0.5) * 40;
        spark.style.cssText = `
          left: ${20 + Math.random() * 60}%;
          --tx: ${tx}px;
          animation-duration: ${0.3 + Math.random() * 0.3}s;
          animation-delay: 0s;
          background: ${Math.random() > 0.5 ? '#e8856a' : '#f5c3a8'};
          width: ${2 + Math.random() * 4}px;
          height: ${2 + Math.random() * 4}px;
        `;
        container.appendChild(spark);
        setTimeout(() => spark.remove(), 600);
      }, i * 40);
    }
  }

  // ── AMBIENT PLATFORM PARTICLES ── //
  function startAmbientParticles(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    function spawnParticle() {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${20 + Math.random() * 60}%;
        width: ${2 + Math.random() * 4}px;
        height: ${2 + Math.random() * 4}px;
        animation-duration: ${1.5 + Math.random() * 2}s;
        animation-delay: ${Math.random() * 0.5}s;
        opacity: ${0.3 + Math.random() * 0.4};
      `;
      container.appendChild(p);
      setTimeout(() => p.remove(), 3000);
    }

    const interval = setInterval(spawnParticle, 400);
    return interval;
  }

  // ── STATION SIGN UPDATE ── //
  function updateStationSign(station, idx, total) {
    let sign = document.getElementById('stationSign');
    if (!sign) {
      sign = document.createElement('div');
      sign.id = 'stationSign';
      sign.className = 'station-sign';
      document.getElementById('metroApp').appendChild(sign);
    }
    sign.innerHTML = `
      <div class="ss-line" style="background:${station.color}"></div>
      <div class="ss-name">${station.fullName}</div>
      <div class="ss-num">${station.num} / ${String(total).padStart(2,'0')} · LINE SR-1</div>
    `;
  }

  // ── FULL TRANSITION SEQUENCE ── //
  async function transition(fromIdx, toIdx, onSwitch) {
    if (isTransitioning) return false;
    isTransitioning = true;
    const dir = toIdx > fromIdx ? 1 : -1;

    try {
      // Signals: preparing route
      // (UI is optional; announcements module handles text/voice)

      // 1. Close doors
      await closeDoors();

      // 2. Departure pause (brief)
      await delay(120);

      // 3. Departure audio + train travel (~2–3s)
      if (window.MetroAudio && typeof window.MetroAudio.playDoorSound === 'function') {
        window.MetroAudio.playDoorSound(false);
      }

      // Move the train overlay while the “content switch” happens at arrival.
      // Travel helper also moves window scenery if available.
      if (window.MetroTravel && typeof window.MetroTravel.travelBetween === 'function') {
        await window.MetroTravel.travelBetween({
          fromIdx,
          toIdx,
          durationMs: 2600,
          onProgress: (p) => {
            // Optional: could hook speed changes here.
          }
        });
      } else {
        await delay(2600);
      }

      // 4. Switch content at arrival
      if (onSwitch) onSwitch();

      // 5. Arrival chime
      if (window.MetroAudio && typeof window.MetroAudio.playArrivalSound === 'function') {
        window.MetroAudio.playArrivalSound();
      }

      // 6. Open doors
      await openDoors();

      // 7. Small settle delay
      await delay(120);

    } catch(e) {
      console.warn('Transition error:', e);
    }

    isTransitioning = false;
    return true;
  }

  function delay(ms) {
    return new Promise(r => setTimeout(r, ms));
  }

  function getIsTransitioning() { return isTransitioning; }

  return {
    closeDoors,
    openDoors,
    arriveAtStation,
    departStation,
    createSparks,
    startAmbientParticles,
    updateStationSign,
    transition,
    getIsTransitioning,
  };
})();

window.MetroTrain = MetroTrain;
