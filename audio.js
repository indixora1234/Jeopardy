// --- AUDIO LOGIC ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(frequency, type, duration, startTime = 0) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime + startTime);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    gain.gain.setValueAtTime(0.1, audioCtx.currentTime + startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + startTime + duration);

    osc.start(audioCtx.currentTime + startTime);
    osc.stop(audioCtx.currentTime + startTime + duration);
}

function playWinSound() {
    playTone(440, 'sine', 0.2, 0);       // A4
    playTone(554.37, 'sine', 0.2, 0.1);  // C#5
    playTone(659.25, 'sine', 0.4, 0.2);  // E5
    playTone(880, 'sine', 0.6, 0.3);     // A5
}

function playLoseSound() {
    playTone(300, 'triangle', 0.3, 0);
    playTone(280, 'triangle', 0.3, 0.2);
    playTone(250, 'triangle', 0.5, 0.4);
}

function playCountdownBeep(secondsLeft) {
    if (typeof audioCtx === 'undefined') return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    // Higher pitch for urgency as time runs out
    osc.frequency.setValueAtTime(secondsLeft === 1 ? 880 : 440, audioCtx.currentTime);
    osc.type = 'square';
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
}

function playDrumRoll(onFinish) {
    if (typeof audioCtx === 'undefined') { onFinish(); return; }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const duration = 2.4;
    const now = audioCtx.currentTime;
    // Rapidly accelerating sawtooth 'snare' hits
    for (let i = 0; i < 50; i++) {
        const frac = i / 50;
        const t = now + frac * frac * duration; // quadratic = accelerates
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140 + i * 3, t);
        gain.gain.setValueAtTime(0.07, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.05);
    }
    setTimeout(onFinish, duration * 1000 + 300);
}
