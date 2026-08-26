// Web Audio API synthesized magical sounds & gentle ambient music generator

class RomanticSoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private ambientTimer: number | null = null;
  private isPlayingAmbient: boolean = false;
  private customAudio: HTMLAudioElement | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopAmbient();
      if (this.customAudio) {
        this.customAudio.pause();
      }
    } else {
      this.startAmbient();
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public playSparkle() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [587.33, 739.99, 880, 1174.66, 1479.98, 1760]; // D5, F#5, A5, D6, F#6, A6

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);

      gain.gain.setValueAtTime(0, now + idx * 0.04);
      gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.04 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.04 + 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + 0.55);
    });
  }

  public playSwoosh() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Low-pass filtered noise + pitch bend sine
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.25);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.6);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.7);
  }

  public playLand(noteOffset = 0) {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const baseFreqs = [440, 554.37, 659.25, 880]; // A major chime
    const freq = baseFreqs[noteOffset % baseFreqs.length];

    // Fundamental note
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Harmonic bell
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2.02, now);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    gain2.gain.setValueAtTime(0, now);
    gain2.gain.linearRampToValueAtTime(0.04, now + 0.02);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 1.3);
    osc2.start(now);
    osc2.stop(now + 0.9);
  }

  public playCelebrationChord() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // F# minor 9 / D Maj7 romantic rich chord progression
    const chord = [293.66, 440.00, 554.37, 659.25, 880.00, 1108.73, 1318.51];

    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.08 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 2.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 2.6);
    });
  }

  public playLoveReveal() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [440, 493.88, 554.37, 659.25, 739.99, 880, 987.77, 1108.73, 1318.51];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);

      gain.gain.setValueAtTime(0, now + i * 0.06);
      gain.gain.linearRampToValueAtTime(0.07, now + i * 0.06 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 1.9);
    });
  }

  public async startAmbient(customUrl?: string) {
    if (this.isMuted) return;

    if (customUrl && customUrl.trim()) {
      const urlToPlay = customUrl.trim();
      let streamUrl = urlToPlay;

      // If it's a JioSaavn URL or non-direct stream, resolve via server proxy
      if (urlToPlay.includes('jiosaavn.com') || !urlToPlay.match(/\.(mp3|wav|ogg|m4a|aac)(\?|$)/i)) {
        try {
          const res = await fetch(`/api/audio-resolve?url=${encodeURIComponent(urlToPlay)}`);
          if (res.ok) {
            const data = await res.json();
            if (data.streamUrl) {
              streamUrl = data.streamUrl;
            }
          }
        } catch {
          // Fallback to direct or ambient
        }
      }

      if (this.customAudio) {
        this.customAudio.pause();
        this.customAudio = null;
      }

      this.customAudio = new Audio(streamUrl);
      this.customAudio.loop = true;
      this.customAudio.volume = 0.45;
      
      const playPromise = this.customAudio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.log("Audio autoplay prevented or failed, using ambient generator fallback:", err);
          this.startProceduralAmbient();
        });
      }
      return;
    }

    this.startProceduralAmbient();
  }

  private startProceduralAmbient() {
    if (this.isPlayingAmbient || this.isMuted) return;
    this.isPlayingAmbient = true;

    // Dreamy pentatonic kalimba/celeste ambient sequence
    const pentatonic = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25]; // C, D, E, G, A, C, D, E
    
    const playNextNote = () => {
      if (!this.isPlayingAmbient || this.isMuted) return;
      const ctx = this.getContext();
      if (ctx) {
        const now = ctx.currentTime;
        const note = pentatonic[Math.floor(Math.random() * pentatonic.length)];
        
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, now);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.025, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 2.2);
      }

      // Next ambient chime every 2.5 - 4.5 seconds
      const nextDelay = 2500 + Math.random() * 2000;
      this.ambientTimer = window.setTimeout(playNextNote, nextDelay);
    };

    playNextNote();
  }

  public stopAmbient() {
    this.isPlayingAmbient = false;
    if (this.ambientTimer) {
      clearTimeout(this.ambientTimer);
      this.ambientTimer = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
    }
  }
}

export const soundEngine = new RomanticSoundEngine();
