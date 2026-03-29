// Web Audio API Sound Synthesis
class AudioSynthesizer {
  constructor() {
    this.audioCtx = null;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      this.audioCtx = new AudioContext();
      this.initialized = true;
    }
  }

  playTone(freq, type, duration, vol) {
    if (!this.initialized) this.init();
    if (!this.audioCtx) return;

    // Resume context if suspended (browser policy)
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    const osc = this.audioCtx.createOscillator();
    const gainNode = this.audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

    // Envelope
    gainNode.gain.setValueAtTime(0, this.audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(vol, this.audioCtx.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + duration);
  }

  playClick() {
    // Soft click (sine wave, high freq, very short)
    this.playTone(800, 'sine', 0.05, 0.15);
  }

  playError() {
    // Low error beep (triangle wave)
    this.playTone(150, 'triangle', 0.15, 0.3);
  }

  playSuccess() {
    // High success chime
    this.playTone(600, 'sine', 0.1, 0.2);
    setTimeout(() => this.playTone(800, 'sine', 0.3, 0.2), 100);
  }
}

export const soundManager = new AudioSynthesizer();
