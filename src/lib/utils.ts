import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Play a short two-tone notification using Web Audio API
export function playNotificationSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const beep = (freq: number, startOffset: number, duration: number) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      // @ts-ignore
      o.frequency.setValueAtTime(freq, now + startOffset);
      g.gain.setValueAtTime(0.0001, now + startOffset);
      g.gain.exponentialRampToValueAtTime(0.18, now + startOffset + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration - 0.02);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now + startOffset);
      o.stop(now + startOffset + duration);
    };

    beep(1000, 0, 0.12);
    beep(780, 0.18, 0.12);
    setTimeout(() => {
      try { ctx.close(); } catch (e) {}
    }, 600);
  } catch (e) {
    // fail silently
    // console.warn('Notification sound failed', e);
  }
}