import { useMemo, useState } from 'react';

export const useSpeechRecognition = ({ onResult }) => {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);

  const Recognition = useMemo(() => {
    if (typeof window === 'undefined') {
      return null;
    }

    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }, []);

  const startListening = () => {
    if (!Recognition) {
      setSupported(false);
      return;
    }

    const recognition = new Recognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript?.trim();

      if (transcript) {
        onResult(transcript);
      }
    };

    recognition.start();
  };

  return { listening, supported: supported && Boolean(Recognition), startListening };
};
