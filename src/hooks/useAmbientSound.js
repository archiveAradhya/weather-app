import { useEffect, useRef, useState } from 'react';

const makeNoiseBuffer = (audioContext, duration = 2) => {
  const buffer = audioContext.createBuffer(
    1,
    audioContext.sampleRate * duration,
    audioContext.sampleRate,
  );
  const channel = buffer.getChannelData(0);

  for (let i = 0; i < channel.length; i += 1) {
    channel[i] = Math.random() * 2 - 1;
  }

  return buffer;
};

const createNoiseLayer = (audioContext, destination, frequency, gainValue) => {
  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();

  source.buffer = makeNoiseBuffer(audioContext);
  source.loop = true;
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = 0.7;
  gain.gain.value = gainValue;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  source.start();

  return source;
};

export const useAmbientSound = (theme) => {
  const [enabled, setEnabled] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      return undefined;
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) {
      return undefined;
    }

    const audioContext = new AudioContext();
    const master = audioContext.createGain();
    master.gain.value = 0.05;
    master.connect(audioContext.destination);

    const sources = [];
    const soundscape = theme?.soundscape ?? 'wind';

    if (soundscape === 'rain' || soundscape === 'thunder') {
      sources.push(createNoiseLayer(audioContext, master, 1800, soundscape === 'thunder' ? 0.09 : 0.075));
      sources.push(createNoiseLayer(audioContext, master, 520, 0.035));
    } else if (soundscape === 'snow') {
      sources.push(createNoiseLayer(audioContext, master, 900, 0.025));
    } else if (soundscape === 'birds') {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = 1460;
      gain.gain.value = 0.012;
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();
      sources.push(oscillator);
    } else {
      sources.push(createNoiseLayer(audioContext, master, 320, 0.028));
    }

    let thunderTimer;
    if (soundscape === 'thunder') {
      thunderTimer = window.setInterval(() => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(58, audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(24, audioContext.currentTime + 0.8);
        gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.14, audioContext.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 1.2);
        osc.connect(gain);
        gain.connect(master);
        osc.start();
        osc.stop(audioContext.currentTime + 1.3);
      }, 10000);
    }

    audioRef.current = { audioContext, sources, thunderTimer };

    return () => {
      if (thunderTimer) {
        window.clearInterval(thunderTimer);
      }

      sources.forEach((source) => {
        try {
          source.stop();
        } catch {
          // Some oscillator sources may already be stopped.
        }
      });
      audioContext.close();
    };
  }, [enabled, theme?.soundscape]);

  return {
    enabled,
    toggleSound: () => setEnabled((current) => !current),
    soundscape: theme?.soundscape ?? 'wind',
    audioReady: Boolean(audioRef.current),
  };
};
