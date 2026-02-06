
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Phone } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

const BottomNav: React.FC = () => {
  const location = useLocation();
  const { t } = useTranslation();

  const navItems = [
    { 
      label: t('nav.catalog'), 
      path: '/', 
      icon: Home 
    },
    { 
      label: t('nav.contacts'), 
      path: '/contacts', 
      icon: Phone 
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-transparent    px-6  pb-safe z-50 ">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || (item.path === '/' && location.pathname.startsWith('/product'));
          
          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive: linkActive }) => cn(
                "bg-white flex flex-col items-center gap-1 transition-all duration-300 active:scale-90 w-[30%] py-2 rounded-t-[40px] shadow-[0_-4px_20px_rgba(0,0,0,0.2)]",
                (isActive || linkActive) ? "text-[#f7c436] border-[1.5px] border-[#f7c436]" : "text-gray-400"
              )}
            >
              <div className={cn(
                "p-1 rounded-xl transition-all duration-500",
              )}>
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
