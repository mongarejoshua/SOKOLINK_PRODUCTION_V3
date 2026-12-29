import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { appConfig } from '@/config/appConfig';

const savedLanguage =
  typeof window !== 'undefined'
    ? window.localStorage.getItem('sokolink-language')
    : null;
const initialLanguage =
  savedLanguage === 'en' || savedLanguage === 'sw'
    ? savedLanguage
    : appConfig.defaultLanguage;

void i18n.use(initReactI18next).init({
  lng: initialLanguage,
  fallbackLng: 'en',
  supportedLngs: [...appConfig.supportedLanguages],
  resources: {
    en: {
      translation: {
        appName: 'SokoLink',
        home: 'Home',
        signIn: 'Sign in',
        createAccount: 'Create account',
        becomeVendor: 'Become a vendor',
        becomeRider: 'Become a rider',
        categories: 'Categories',
        location: 'Location',
        help: 'Help',
        searchPlaceholder: 'Search products, brands and stores',
        marketplaceCategorySearch: 'Marketplace category search',
      },
    },
    sw: {
      translation: {
        appName: 'SokoLink',
        home: 'Nyumbani',
        signIn: 'Ingia',
        createAccount: 'Fungua akaunti',
        becomeVendor: 'Kuwa muuzaji',
        becomeRider: 'Kuwa mpanda',
        categories: 'Kategoria',
        location: 'Mahali',
        help: 'Msaada',
        searchPlaceholder: 'Tafuta bidhaa, chapa na maduka',
        marketplaceCategorySearch: 'Tafuta kategoria za soko',
      },
    },
  },
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
