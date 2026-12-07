import { useOSStore } from '../store/osStore';

// Safe lazy loading of AudioContext
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtx = new AudioCtxClass();
    } catch (e) {
      console.warn('Web Audio API is not supported in this environment:', e);
    }
  }
  
  // Resume context if suspended (browser security policy)
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Ignore errors from autoplay policy
    });
  }
  
  return audioCtx;
}

// System sounds engine
export const systemSounds = {
  /**
   * Play a clean, micro-blip click sound.
   */
  playClick: () => {
    // Check user preference
    const enabled = useOSStore.getState().soundEnabled;
    if (!enabled) return;

    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    
    // Create oscillator and gain
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = 'sine';
    
    // Pitch envelope: slides from 1200Hz down to 800Hz in 50ms
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(700, now + 0.06);
    
    // Volume envelope: very sharp click, fades to 0 in 60ms
    gainNode.gain.setValueAtTime(0.04, now);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.06);
  },

  /**
   * Play a warm, welcoming ascending chime.
   */
  playOpen: () => {
    const enabled = useOSStore.getState().soundEnabled;
    if (!enabled) return;

    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const playNote = (freq: number, startTime: number, duration: number, volume: number) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      
      // Gentle fade-in and smooth fade-out
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.03);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    // Staggered notes for a friendly chord (C5 - E5 - G5)
    playNote(523.25, now, 0.25, 0.05);       // C5
    playNote(659.25, now + 0.05, 0.25, 0.05); // E5
    playNote(783.99, now + 0.10, 0.35, 0.05); // G5
  },

  /**
   * Play a subtle descending swipe/blip sound.
   */
  playClose: () => {
    const enabled = useOSStore.getState().soundEnabled;
    if (!enabled) return;

    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const playNote = (freq: number, startTime: number, duration: number, volume: number) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      
      gainNode.gain.setValueAtTime(volume, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    // Descending note pair for closing (A5 -> D5)
    playNote(783.99, now, 0.15, 0.04);       // G5
    playNote(587.33, now + 0.06, 0.20, 0.04); // D5
  },

  /**
   * Play a soft, sweeping down/minimize effect.
   */
  playMinimize: () => {
    const enabled = useOSStore.getState().soundEnabled;
    if (!enabled) return;

    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = 'sine';
    
    // Smooth frequency slide down
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.linearRampToValueAtTime(220, now + 0.25);
    
    // Smooth envelope fading out
    gainNode.gain.setValueAtTime(0.05, now);
    gainNode.gain.linearRampToValueAtTime(0.01, now + 0.10);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.25);
  },

  /**
   * Play an elegant rising swell/maximize effect.
   */
  playMaximize: () => {
    const enabled = useOSStore.getState().soundEnabled;
    if (!enabled) return;

    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = 'sine';
    
    // Smooth frequency slide up
    osc.frequency.setValueAtTime(330, now);
    osc.frequency.linearRampToValueAtTime(660, now + 0.25);
    
    // Progressive swell
    gainNode.gain.setValueAtTime(0.01, now);
    gainNode.gain.linearRampToValueAtTime(0.05, now + 0.12);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.25);
  }
};
