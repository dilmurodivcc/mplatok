
import React from 'react';
import { Link } from 'react-router-dom';
import { IconButton } from "@chakra-ui/react";
import { LuMoon, LuSun } from "react-icons/lu";
import { Image } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';

const Header: React.FC = () => {
  const { i18n, t } = useTranslation();
  const currentLanguage = (i18n.resolvedLanguage || i18n.language || 'uz').split('-')[0];
  const languages = [
    { code: 'uz', label: 'UZ', title: t('language.uz') },
    { code: 'ru', label: 'RU', title: t('language.ru') }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <Image src="/logo.png" alt={t('common.logoAlt')} width={90} />
        </Link>

        <nav className="flex items-center space-x-4">
          <div className="flex items-center rounded-full border border-gray-200 bg-gray-50 p-[3px]">
            {languages.map((lang) => {
              const isActive = currentLanguage === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  title={lang.title}
                  aria-label={`${t('language.label')}: ${lang.title}`}
                  aria-pressed={isActive}
                  onClick={() => i18n.changeLanguage(lang.code)}
                  className={cn(
                    "px-2.5 py-1 text-[12px] font-bold rounded-full transition-colors",
                    isActive
                      ? "bg-[#f7c436] text-white"
                      : "text-gray-500 hover:text-gray-900"
                  )}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>
        
        </nav>
      </div>
    </header>
  );
};

export default Header;
