import { useAppearance } from '../features/info/hooks/useAppearance';
import { translations } from '../utils/translations';

export function useTranslation() {
  const { lang, setLang } = useAppearance();

  const t = (key, defaultText = '') => {
    if (!key) return '';

    const keys = key.split('.');
    
    // 1. Try to find the translation in the current language
    let value = translations[lang] || translations.vi;
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        value = undefined;
        break;
      }
    }

    if (value !== undefined) {
      return value;
    }

    // 2. Fallback to Vietnamese ('vi') if not found in current language
    let fallback = translations.vi;
    for (const k of keys) {
      if (fallback && typeof fallback === 'object') {
        fallback = fallback[k];
      } else {
        fallback = undefined;
        break;
      }
    }

    return fallback !== undefined ? fallback : (defaultText || key);
  };

  return { t, lang, setLang };
}
