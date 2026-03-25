import { useCallback } from 'react';
import { useAppStore } from '@/store/use-app-store';

export function useSpeech() {
  const { ttsEnabled, language } = useAppStore();

  const speak = useCallback((text: string | null | undefined) => {
    if (!text || !ttsEnabled || typeof window === 'undefined') return;
    
    // Stop any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set language based on app state
    switch(language) {
      case 'es': utterance.lang = 'es-ES'; break;
      case 'fr': utterance.lang = 'fr-FR'; break;
      default: utterance.lang = 'en-US'; break;
    }
    
    utterance.rate = 0.95; // Slightly slower for better comprehension
    utterance.pitch = 1.05;
    
    window.speechSynthesis.speak(utterance);
  }, [ttsEnabled, language]);

  return { speak };
}
