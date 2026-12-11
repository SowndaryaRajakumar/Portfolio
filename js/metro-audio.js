// ============================================================
// METRO AUDIO — Web Audio API Ambient Sounds
// ============================================================

const MetroAudio = (() => {
  let ctx = null;
  let masterGain = null;
  let isMuted = false;
  let isInitialized = false;
  let ambientNodes = [];

  function init() {
    if (isInitialized) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.18, ctx.currentTime);
      masterGain.connect(ctx.destination);
      isInitialized = true;
      startAmbient();
    } catch(e) {
      console.log('Web Audio not available');
    }
  }

  function resume() {
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }

  // ── AMBIENT DRONE (metro hum) ── //
  function createDrone(freq, gain, detune = 0) {
    if (!ctx) return null;
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.detune.setValueAtTime(detune, ctx.currentTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, ctx.currentTime);
    filter.Q.setValueAtTime(0.5, ctx.currentTime);

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(gain, ctx.currentTime + 2);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(masterGain);
    osc.start();

    return { osc, gainNode, filter };
  }

  // ── SOFT MELODY (pentatonic) ── //
  function playMelodyNote(freq, time, dur, vol = 0.08) {
    if (!ctx || isMuted) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(vol, time + 0.05);
    env.gain.linearRampToValueAtTime(vol * 0.6, time + dur * 0.5);
    env.gain.linearRampToValueAtTime(0, time + dur);

    osc.connect(env);
    env.connect(masterGain);
    osc.start(time);
    osc.stop(time + dur + 0.1);
  }

  function startMelodyLoop() {
    if (!ctx || isMuted) return;
    // Pentatonic scale: C D E G A (C4 = 261.63)
    const pentatonic = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
    const pattern = [0, 2, 4, 5, 4, 2, 0, 1, 3, 5, 3, 1];
    let step = 0;
    const bpm = 72;
    const beatDur = 60 / bpm;

    function scheduleMelody() {
      if (isMuted || !ctx) return;
      const now = ctx.currentTime;
      const note = pentatonic[pattern[step % pattern.length]];
      const octave = step % 12 < 6 ? 1 : 2;
      playMelodyNote(note * octave, now, beatDur * 1.8, 0.04 + Math.random() * 0.02);
      step++;
      setTimeout(scheduleMelody, beatDur * 1000 * (1 + (Math.random() * 0.4)));
    }

    setTimeout(scheduleMelody, 1500);
  }

  // ── TRAIN ARRIVAL SOUND ── //
  function playArrivalSound() {
    if (!ctx || isMuted) return;
    resume();
    const now = ctx.currentTime;

    // Bell ding
    [880, 1109, 1318].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.12);
      env.gain.setValueAtTime(0, now + i * 0.12);
      env.gain.linearRampToValueAtTime(0.12, now + i * 0.12 + 0.02);
      env.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.8);
      osc.connect(env);
      env.connect(masterGain);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 1);
    });
  }

  // ── DOOR SOUND ── //
  function playDoorSound(isOpening) {
    if (!ctx || isMuted) return;
    resume();
    const now = ctx.currentTime;

    const bufSize = ctx.sampleRate * 0.3;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.05;
    }

    const src = ctx.createBufferSource();
    const filt = ctx.createBiquadFilter();
    const env = ctx.createGain();

    filt.type = 'bandpass';
    filt.frequency.setValueAtTime(isOpening ? 800 : 600, now);
    filt.Q.setValueAtTime(2, now);

    src.buffer = buf;
    env.gain.setValueAtTime(isOpening ? 0.15 : 0.1, now);
    env.gain.linearRampToValueAtTime(0, now + 0.3);

    src.connect(filt);
    filt.connect(env);
    env.connect(masterGain);
    src.start(now);
  }

  // ── CHIME SOUND (station transition) ── //
  function playTransitionChime() {
    if (!ctx || isMuted) return;
    resume();
    playArrivalSound();
  }

  // ── EASTER EGG SOUND ── //
  function playEasterEgg() {
    if (!ctx) return;
    resume();
    const now = ctx.currentTime;
    const melody = [523, 659, 784, 1047, 784, 659, 523];
    melody.forEach((f, i) => {
      playMelodyNote(f, now + i * 0.15, 0.3, 0.15);
    });
  }

  // ── START ALL AMBIENT ── //
  function startAmbient() {
    if (!ctx) return;
    // Low Metro hum
    ambientNodes.push(createDrone(55,  0.06, 0));
    ambientNodes.push(createDrone(110, 0.04, 3));
    ambientNodes.push(createDrone(165, 0.025, -2));

    // Melody
    startMelodyLoop();
  }

  function stopAllAmbient() {
    ambientNodes.forEach(n => {
      try {
        n.gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
        setTimeout(() => n.osc.stop(), 600);
      } catch(e) {}
    });
    ambientNodes = [];
  }

  function toggleMute() {
    if (!isInitialized) {
      init();
      return false;
    }
    isMuted = !isMuted;
    if (masterGain) {
      masterGain.gain.linearRampToValueAtTime(
        isMuted ? 0 : 0.18,
        ctx.currentTime + 0.3
      );
    }
    return isMuted;
  }

  function getMuted() { return isMuted; }

  return {
    init,
    resume,
    toggleMute,
    getMuted,
    playArrivalSound,
    playDoorSound,
    playTransitionChime,
    playEasterEgg,
  };
})();

window.MetroAudio = MetroAudio;
