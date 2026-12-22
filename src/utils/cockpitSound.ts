/**
 * Generates a soft, realistic cockpit confirmation chime via the Web Audio API.
 * Gracefully no-ops if audio is unavailable or blocked.
 */
let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }
  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === 'suspended') {
    void sharedAudioContext.resume().catch(() => {});
  }
  return sharedAudioContext;
}

export function playCockpitConfirmSound(variant: 'website' | 'registration' = 'website'): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      return;
    }

    const now = ctx.currentTime;

    // Master low-volume gain for a calm, refined cockpit tone
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.connect(ctx.destination);

    // Subtle mechanical avionics switch click
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(1400, now);
    clickOsc.frequency.exponentialRampToValueAtTime(420, now + 0.018);

    clickGain.gain.setValueAtTime(0.06, now);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    clickOsc.connect(clickGain);
    clickGain.connect(ctx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.025);

    // Soft dual-tone cockpit confirmation chime
    const firstFreq = variant === 'website' ? 783.99 : 880.0; // G5 / A5
    const secondFreq = variant === 'website' ? 1046.5 : 1174.66; // C6 / D6

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(firstFreq, now + 0.018);
    gain1.gain.setValueAtTime(0.0001, now + 0.018);
    gain1.gain.linearRampToValueAtTime(0.07, now + 0.035);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc1.connect(gain1);
    gain1.connect(masterGain);
    osc1.start(now + 0.018);
    osc1.stop(now + 0.3);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(secondFreq, now + 0.095);
    gain2.gain.setValueAtTime(0.0001, now + 0.095);
    gain2.gain.linearRampToValueAtTime(0.055, now + 0.115);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    osc2.connect(gain2);
    gain2.connect(masterGain);
    osc2.start(now + 0.095);
    osc2.stop(now + 0.44);

    masterGain.gain.setValueAtTime(1, now);
  } catch {
    // Ignore audio errors silently so navigation is never impeded
  }
}
