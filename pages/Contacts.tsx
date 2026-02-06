
import React from 'react';
import { Phone, Send, MapPin, Clock, Instagram } from 'lucide-react';
import { CONTACTS } from '../types';
import { useTranslation } from 'react-i18next';

const Contacts: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 py-10 animate-in slide-in-from-bottom duration-500">
      <div className="max-w-2xl mx-auto text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('contacts.title')}</h1>
        <p className="text-gray-600">{t('contacts.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {/* Contact Links */}
        <div className="space-y-4">
           <a 
            // Fix: Replaced non-existent CONTACTS.TELEGRAM_LINK with getTelegramLink() method call
            href={CONTACTS.getTelegramLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-6 bg-white border border-gray-100 rounded-2xl hover:border-[#D4AF37] transition-all group shadow-sm"
          >
            <div className="w-12 h-12 bg-blue-50 text-[#0088cc] rounded-xl flex items-center justify-center group-hover:bg-[#0088cc] group-hover:text-white transition-colors">
              <Send size={24} />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t('contacts.telegram')}</p>
              <p className="text-lg font-bold text-gray-900">@{CONTACTS.TELEGRAM_USERNAME}</p>
            </div>
          </a>

          <a 
            href={`tel:${CONTACTS.PHONE_NUMBER}`}
            className="flex items-center gap-4 p-6 bg-white border border-gray-100 rounded-2xl hover:border-[#D4AF37] transition-all group shadow-sm"
          >
            <div className="w-12 h-12 bg-yellow-50 text-[#D4AF37] rounded-xl flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-white transition-colors">
              <Phone size={24} />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t('contacts.phone')}</p>
              <p className="text-lg font-bold text-gray-900">{CONTACTS.PHONE_NUMBER}</p>
            </div>
          </a>
        </div>

        {/* Info Blocks */}
        <div className="space-y-4">
          <div className="p-6 bg-gray-50 rounded-2xl">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-white rounded-lg text-gray-400">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t('contacts.workingHours')}</p>
                <p className="text-gray-900 font-medium">{t('contacts.mondaySunday')}</p>
                <p className="text-gray-600">09:00 - 20:00</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white rounded-lg text-gray-400">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{t('contacts.showroom')}</p>
                <p className="text-gray-900 font-medium">{t('contacts.location')}</p>
                <p className="text-gray-600">{t('contacts.address')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 text-center">
        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6">{t('contacts.followUs')}</h3>
        <div className="flex justify-center gap-4">
          <a href="#" className="w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:text-pink-500 transition-colors">
            <Instagram size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
