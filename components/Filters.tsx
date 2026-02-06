
import React from 'react';
import { Search, Check } from 'lucide-react';
import { COLORS, MATERIALS } from '../lib/products';
import { FilterState } from '../types';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

interface FiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onClose?: () => void;
}

const Filters: React.FC<FiltersProps> = ({ filters, onChange, onClose }) => {
  const { t } = useTranslation();
  const toggleItem = (list: string[], item: string, key: 'colors' | 'materials') => {
    const newList = list.includes(item) 
      ? list.filter(i => i !== item) 
      : [...list, item];
    onChange({ ...filters, [key]: newList });
  };

  const clearFilters = () => {
    onChange({
      q: '',
      colors: [],
      materials: [],
      minPrice: '',
      maxPrice: '',
      isNew: false
    });
  };

  return (
    <div className="flex flex-col space-y-8 pb-10">
      {/* Search */}
      <div className="space-y-3">
        <label className="text-sm font-bold uppercase tracking-wider text-gray-900">{t('filters.searchLabel')}</label>
        <div className="relative">
          <input
            type="text"
            placeholder={t('filters.searchPlaceholder')}
            value={filters.q}
            onChange={(e) => onChange({ ...filters, q: e.target.value })}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#D4AF37] transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-3">
        <label className="text-sm font-bold uppercase tracking-wider text-gray-900">{t('filters.colors')}</label>
        <div className="flex flex-wrap gap-2">
          {COLORS.map(color => (
            <button
              key={color}
              onClick={() => toggleItem(filters.colors, color, 'colors')}
              className={cn(
                "px-4 py-2 rounded-full text-sm border transition-all flex items-center gap-1.5",
                filters.colors.includes(color)
                  ? "bg-[#D4AF37] border-[#D4AF37] text-white"
                  : "bg-white border-gray-200 text-gray-600 hover:border-[#D4AF37]"
              )}
            >
              {filters.colors.includes(color) && <Check size={14} />}
              {t(`colors.${color}`, { defaultValue: color })}
            </button>
          ))}
        </div>
      </div>

      {/* Materials */}
      <div className="space-y-3">
        <label className="text-sm font-bold uppercase tracking-wider text-gray-900">{t('filters.materials')}</label>
        <div className="flex flex-wrap gap-2">
          {MATERIALS.map(material => (
            <button
              key={material}
              onClick={() => toggleItem(filters.materials, material, 'materials')}
              className={cn(
                "px-4 py-2 rounded-full text-sm border transition-all flex items-center gap-1.5",
                filters.materials.includes(material)
                  ? "bg-black border-black text-white"
                  : "bg-white border-gray-200 text-gray-600 hover:border-black"
              )}
            >
              {filters.materials.includes(material) && <Check size={14} />}
              {t(`materials.${material}`, { defaultValue: material })}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <label className="text-sm font-bold uppercase tracking-wider text-gray-900">{t('filters.priceRange')}</label>
        <div className="flex gap-4">
          <input
            type="number"
            placeholder={t('filters.min')}
            value={filters.minPrice}
            onChange={(e) => onChange({ ...filters, minPrice: e.target.value })}
            className="w-1/2 px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#D4AF37]"
          />
          <input
            type="number"
            placeholder={t('filters.max')}
            value={filters.maxPrice}
            onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
            className="w-1/2 px-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#D4AF37]"
          />
        </div>
      </div>

      {/* Checkboxes */}
      <div className="space-y-3">
        <label className="flex items-center space-x-3 cursor-pointer group">
          <div className={cn(
            "w-5 h-5 rounded border flex items-center justify-center transition-all",
            filters.isNew ? "bg-[#D4AF37] border-[#D4AF37]" : "border-gray-300 group-hover:border-[#D4AF37]"
          )}>
            {filters.isNew && <Check size={14} className="text-white" />}
          </div>
          <input 
            type="checkbox" 
            className="hidden" 
            checked={filters.isNew}
            onChange={(e) => onChange({ ...filters, isNew: e.target.checked })}
          />
          <span className="text-sm text-gray-700">{t('filters.newOnly')}</span>
        </label>
      </div>

      {/* Clear Button */}
      <div className="pt-4 flex flex-col gap-3">
        <button
          onClick={clearFilters}
          className="w-full py-4 text-sm font-bold text-gray-500 hover:text-[#D4AF37] transition-colors"
        >
          {t('filters.clear')}
        </button>
        {onClose && (
           <button
           onClick={onClose}
           className="w-full py-4 bg-black text-white rounded-xl font-bold transition-transform active:scale-95"
         >
           {t('filters.showResults')}
         </button>
        )}
      </div>
    </div>
  );
};

export default Filters;
