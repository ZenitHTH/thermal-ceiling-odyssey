const translations = {
  en: {
    thermal_core: 'Thermal_Core',
    recycling_station: 'Recycling_Station',
    industrial_system: 'Industrial_System:',
    loop_version: 'WASTEWATER_RECYCLING_LOOP_v06',
    status_balanced: 'Status: BALANCED',
  },
  th: {
    thermal_core: 'แกนความร้อน',
    recycling_station: 'สถานีบำบัดน้ำ',
    industrial_system: 'ระบบอุตสาหกรรม:',
    loop_version: 'ระบบหมุนเวียนน้ำทิ้ง_v06',
    status_balanced: 'สถานะ: สมดุล',
  },
};

/**
 * A simple translation function that supports multiple languages.
 * @param {string} key - The key to translate.
 * @param {string} lang - The language code (e.g., 'en', 'th'). Defaults to 'en'.
 * @returns {string} - The translated string or the key if not found.
 */
export function t(key, lang = 'en') {
  const dictionary = translations[lang] || translations.en;
  return dictionary[key] || key;
}

/**
 * React hook for using translations.
 */
import { useState, useCallback } from 'react';

export function useTranslation(initialLang = 'en') {
  const [lang, setLang] = useState(initialLang);

  const translate = useCallback((key) => t(key, lang), [lang]);

  return { t: translate, lang, setLang };
}
