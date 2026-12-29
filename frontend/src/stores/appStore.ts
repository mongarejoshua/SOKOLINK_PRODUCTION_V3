import { create } from 'zustand';
import { appConfig } from '@/config/appConfig';
import type { SupportedLanguage } from '@/config/environment';

interface AppStore {
  language: SupportedLanguage;
  setLanguage: (language: SupportedLanguage) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  language:
    (typeof window !== 'undefined'
      ? (window.localStorage.getItem(
          'sokolink-language',
        ) as SupportedLanguage | null)
      : null) ?? appConfig.defaultLanguage,
  setLanguage: (language) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('sokolink-language', language);
    }
    set({ language });
  },
}));
