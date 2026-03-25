import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark';
type Language = 'en' | 'es' | 'fr';
type TextSize = 'normal' | 'large' | 'xlarge';

interface AppState {
  // Theme & Appearance
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  
  // Accessibility
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  grayscale: boolean;
  setGrayscale: (val: boolean) => void;
  readableFont: boolean;
  setReadableFont: (val: boolean) => void;
  ttsEnabled: boolean;
  setTtsEnabled: (val: boolean) => void;
  
  // Localization
  language: Language;
  setLanguage: (lang: Language) => void;
  
  // App State
  sidebarOpen: boolean;
  setSidebarOpen: (val: boolean) => void;
  firstTimeUser: boolean;
  setFirstTimeUser: (val: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      
      textSize: 'normal',
      setTextSize: (textSize) => set({ textSize }),
      
      highContrast: false,
      setHighContrast: (highContrast) => set({ highContrast }),
      
      grayscale: false,
      setGrayscale: (grayscale) => set({ grayscale }),
      
      readableFont: false,
      setReadableFont: (readableFont) => set({ readableFont }),
      
      ttsEnabled: false,
      setTtsEnabled: (ttsEnabled) => set({ ttsEnabled }),
      
      language: 'en',
      setLanguage: (language) => set({ language }),
      
      sidebarOpen: true,
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      
      firstTimeUser: true,
      setFirstTimeUser: (firstTimeUser) => set({ firstTimeUser }),
    }),
    {
      name: 'kai-app-storage',
    }
  )
);

// Translation Dictionary 
export const translations = {
  en: {
    dashboard: "Dashboard",
    features: "Features",
    suggestions: "Suggestions",
    rewards: "Rewards",
    profile: "Profile",
    welcome: "Welcome back",
    search: "Search anything...",
    try_saying: "Try saying",
    quick_actions: "Quick Actions",
    did_you_know: "Did you know?",
    recent_activity: "Recent Activity",
  },
  es: {
    dashboard: "Tablero",
    features: "Funciones",
    suggestions: "Sugerencias",
    rewards: "Recompensas",
    profile: "Perfil",
    welcome: "Bienvenido de nuevo",
    search: "Busca cualquier cosa...",
    try_saying: "Intenta decir",
    quick_actions: "Acciones Rápidas",
    did_you_know: "¿Sabías que?",
    recent_activity: "Actividad Reciente",
  },
  fr: {
    dashboard: "Tableau de bord",
    features: "Fonctionnalités",
    suggestions: "Suggestions",
    rewards: "Récompenses",
    profile: "Profil",
    welcome: "Bon retour",
    search: "Recherchez n'importe quoi...",
    try_saying: "Essayez de dire",
    quick_actions: "Actions Rapides",
    did_you_know: "Le saviez-vous ?",
    recent_activity: "Activité Récente",
  }
};
