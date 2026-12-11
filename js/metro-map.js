// ============================================================
// METRO MAP — Minimap Canvas Renderer
// ============================================================

const MetroMap = (() => {
  let canvas, ctx;
  let currentIdx = 0;
  let trainPos = 0; // 0..1 along track
  let animFrame;
  let trainAnimDir = 1;

  const STATIONS_DATA = () => window.STATIONS;

  function init() {
    canvas = document.getElementById('minimapCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    // Retina
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr || 300 * dpr;
    canvas.height = rect.height * dpr || 120 * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width  = (rect.width  || 300) + 'px';
    canvas.style.height = (rect.height || 120) + 'px';

    animate();
  }

  function setStation(idx) {
    currentIdx = idx;
  }

  function animateTrainTo(targetPct, cb) {
    const start = trainPos;
    const dur = 600;
    const t0 = performance.now();
    function step(now) {
      const p = Math.min((now - t0) / dur, 1);
      const ease = p < 0.5 ? 2*p*p : -1+(4-2*p)*p;
      trainPos = start + (targetPct - start) * ease;
      if (p < 1) requestAnimationFrame(step);
      else { trainPos = targetPct; if (cb) cb(); }
    }
    requestAnimationFrame(step);
  }

  function draw() {
    const w = parseInt(canvas.style.width)  || 300;
    const h = parseInt(canvas.style.height) || 120;
    ctx.clearRect(0, 0, w, h);

    const stations = STATIONS_DATA();
    if (!stations || !stations.length) return;

    const pad = 20;
    const trackY = h / 2;
    const trackW = w - pad * 2;
    const spacing = trackW / (stations.length - 1);

    // ── Draw track ──
    // Shadow track
    ctx.beginPath();
    ctx.moveTo(pad, trackY);
    ctx.lineTo(w - pad, trackY);
    ctx.strokeStyle = 'rgba(212,100,58,0.1)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Main track
    const grad = ctx.createLinearGradient(pad, 0, w - pad, 0);
    grad.addColorStop(0, 'rgba(212,100,58,0.25)');
    grad.addColorStop(0.5, 'rgba(232,133,106,0.6)');
    grad.addColorStop(1, 'rgba(196,133,90,0.25)');
    ctx.beginPath();
    ctx.moveTo(pad, trackY);
    ctx.lineTo(w - pad, trackY);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Progress highlight (visited portion)
    const progressX = pad + currentIdx * spacing;
    const progGrad = ctx.createLinearGradient(pad, 0, progressX, 0);
    progGrad.addColorStop(0, 'rgba(212,100,58,0.8)');
    progGrad.addColorStop(1, 'rgba(232,133,106,0.9)');
    ctx.beginPath();
    ctx.moveTo(pad, trackY);
    ctx.lineTo(progressX, trackY);
    ctx.strokeStyle = progGrad;
    ctx.lineWidth = 3;
    ctx.stroke();

    // ── Draw stations ──
    stations.forEach((st, i) => {
      const x = pad + i * spacing;
      const isActive = i === currentIdx;
      const isVisited = i <= currentIdx;

      // Dot shadow
      ctx.beginPath();
      ctx.arc(x, trackY, isActive ? 9 : 5, 0, Math.PI*2);
      ctx.fillStyle = isActive ? 'rgba(212,100,58,0.25)' : 'rgba(212,100,58,0.08)';
      ctx.fill();

      // Main dot
      ctx.beginPath();
      ctx.arc(x, trackY, isActive ? 6 : 4, 0, Math.PI*2);
      ctx.fillStyle = isActive ? '#d4643a' : (isVisited ? 'rgba(212,100,58,0.7)' : 'rgba(212,100,58,0.3)');
      ctx.fill();

      // Active ring pulse
      if (isActive) {
        const pulse = 0.5 + 0.5 * Math.sin(Date.now() / 400);
        ctx.beginPath();
        ctx.arc(x, trackY, 6 + pulse * 4, 0, Math.PI*2);
        ctx.strokeStyle = `rgba(212,100,58,${0.5 * (1 - pulse)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Station label
      const label = st.num;
      ctx.fillStyle = isActive ? '#d4643a' : (isVisited ? 'rgba(212,100,58,0.8)' : 'rgba(180,100,80,0.4)');
      ctx.font = `${isActive ? '700' : '500'} 8px JetBrains Mono, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText(label, x, trackY + 18);

      // Short station name (every other to save space)
      if (i % 2 === 0 || stations.length <= 5) {
        ctx.fillStyle = isActive ? 'rgba(45,31,26,0.9)' : 'rgba(107,64,53,0.5)';
        ctx.font = `${isActive ? '600' : '400'} 6px DM Sans, sans-serif`;
        const short = st.name.substring(0, 4);
        ctx.fillText(short, x, trackY - 14);
      }
    });

    // ── Draw animated train dot ──
    const trainX = pad + trainPos * trackW;
    const trainPulse = 0.3 + 0.7 * Math.abs(Math.sin(Date.now() / 200));

    // Train glow
    ctx.beginPath();
    ctx.arc(trainX, trackY - 1, 5 + trainPulse * 2, 0, Math.PI*2);
    ctx.fillStyle = `rgba(232,133,106,${0.2 * trainPulse})`;
    ctx.fill();

    // Train body
    ctx.fillStyle = '#e8856a';
    ctx.beginPath();
    ctx.roundRect(trainX - 7, trackY - 5, 14, 8, 2);
    ctx.fill();

    // Train windows
    ctx.fillStyle = 'rgba(255,255,200,0.9)';
    ctx.fillRect(trainX - 5, trackY - 3, 4, 4);
    ctx.fillRect(trainX + 1, trackY - 3, 4, 4);
  }

  let lastFrame = 0;
  function animate() {
    const now = performance.now();
    if (now - lastFrame > 16) { // ~60fps
      draw();
      lastFrame = now;
    }
    animFrame = requestAnimationFrame(animate);
  }

  return { init, setStation, animateTrainTo };
})();

window.MetroMap = MetroMap;
