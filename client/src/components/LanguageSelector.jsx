// src/components/LanguageSelector.jsx
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

const languages = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
];

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const current = languages.find((l) => l.code === i18n.language) || languages[0];

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    setOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center space-x-2 bg-white border rounded px-3 py-1 hover:shadow transition"
      >
        <span>{current.flag}</span>
        <span>{current.label}</span>
        <FiChevronDown className="text-gray-500" />
      </button>

      {open && (
        <div className="absolute z-10 mt-2 w-full bg-white border rounded shadow-lg">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className="w-full flex items-center space-x-2 px-3 py-2 hover:bg-gray-100"
            >
              <span>{lang.flag}</span>
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
