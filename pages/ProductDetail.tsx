
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Phone, Send, Info } from 'lucide-react';
import { products } from '../lib/products';
import { formatPrice, cn } from '../lib/utils';
import { CONTACTS } from '../types';
import Badge from '../components/Badge';
import Modal from '../components/Modal';
import { useTranslation } from 'react-i18next';

const ProductDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  
  const product = products.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-2xl font-bold">{t('product.notFound')}</h2>
        <button 
          onClick={() => navigate('/')}
          className="mt-6 px-8 py-3 bg-[#D4AF37] text-white rounded-full font-bold"
        >
          {t('product.backToCatalog')}
        </button>
      </div>
    );
  }

  const productName = t(`products.${product.id}.name`, { defaultValue: product.name });
  const productDescription = t(`products.${product.id}.description`, { defaultValue: product.description });
  const materialLabel = t(`materials.${product.material}`, { defaultValue: product.material });
  const colorLabel = t(`colors.${product.color}`, { defaultValue: product.color });
  const telegramMessage = t('telegram.message', { product: productName });

  return (
    <div className="pb-32 animate-in fade-in duration-700">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 pt-6 md:pt-12">
          {/* Gallery Section */}
          <div className="space-y-4">
            <div className="relative w-full h-[350px] bg-gray-100 rounded-[2rem] overflow-hidden group">
              <img 
                src={product.images[activeImageIdx]} 
                alt={productName}
                className="w-full h-full object-cover transition-all duration-700"
              />
              {/* Dots */}
              <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
                {product.images.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      activeImageIdx === idx ? "w-8 bg-white shadow-lg" : "w-1.5 bg-white/40"
                    )}
                  />
                ))}
              </div>
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
               {product.images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={cn(
                      "flex-shrink-0 w-20 h-24 rounded-2xl overflow-hidden border-2 transition-all",
                      activeImageIdx === idx ? "border-[#D4AF37]" : "border-transparent opacity-60 hover:opacity-100"
                    )}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                  </button>
               ))}
            </div>
          </div>

          {/* Info Section */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              {product.isNew && <Badge>{t('badges.newCollection')}</Badge>}
              <Badge variant="white" className="border-gray-100 text-gray-500">{materialLabel}</Badge>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight mb-4 italic tracking-tight">
              {productName}
            </h1>
            
            <div className="flex items-baseline gap-3 mb-10">
              <span className="text-3xl font-bold text-[#D4AF37]">{formatPrice(product.price)}</span>
              <span className="text-sm text-gray-400 font-medium tracking-tight">{t('product.premiumQuality')}</span>
            </div>

            <div className="bg-gray-50 rounded-[2rem] p-8 space-y-6 mb-10">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">{t('product.material')}</span>
                <span className="text-gray-900 font-bold">{materialLabel}</span>
              </div>
              <div className="flex justify-between items-center text-sm border-t border-gray-100 pt-6">
                <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">{t('product.color')}</span>
                <span className="flex items-center gap-3 text-gray-900 font-bold">
                  <span className="w-3 h-3 rounded-full border border-gray-200 shadow-sm" style={{ backgroundColor: product.color.toLowerCase() }} />
                  {colorLabel}
                </span>
              </div>
            </div>

            <div className="space-y-4 mb-12">
              <div className="flex items-center gap-2 text-gray-900">
                <Info size={18} className="text-[#D4AF37]" />
                <h3 className="text-sm font-black uppercase tracking-widest">{t('product.details')}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg font-light">
                {productDescription}
              </p>
            </div>

            <div className="hidden md:block mt-auto">
              <button 
                onClick={() => setIsOrderModalOpen(true)}
                className="w-full py-6 bg-[#D4AF37] text-white rounded-3xl font-black text-xl shadow-xl shadow-yellow-600/30 active:scale-95 transition-all"
              >
                {t('product.placeOrder')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button (Mobile) */}
      <div className="md:hidden  bottom-8 left-6 right-6 z-40">
        <button 
          onClick={() => setIsOrderModalOpen(true)}
          className="w-full py-6 bg-[#D4AF37] text-white rounded-[2.5rem] font-black text-xl shadow-2xl shadow-yellow-600/40 active:scale-95 transition-all flex items-center justify-center gap-3"
        >
          <ShoppingBag size={24} />
          {t('product.purchaseScarf')}
        </button>
      </div>

      {/* Inquiry Modal */}
      <Modal 
        isOpen={isOrderModalOpen} 
        onClose={() => setIsOrderModalOpen(false)} 
        title={t('product.inquiry')}
      >
        <div className="space-y-8 py-2">
          <div className="flex items-center gap-4 bg-gray-50 p-5 rounded-3xl">
            <img src={product.images[0]} className="w-20 h-20 rounded-2xl object-cover shadow-sm" />
            <div>
              <p className="font-bold text-gray-900 text-lg leading-tight">{productName}</p>
              <p className="text-[#D4AF37] font-bold mt-1">{formatPrice(product.price)}</p>
            </div>
          </div>

          <div className="space-y-4">
            <a 
              href={CONTACTS.getTelegramLink(telegramMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-5 bg-[#0088cc] text-white rounded-2xl font-bold transition-transform active:scale-95 shadow-xl shadow-blue-500/20"
            >
              <Send size={20} />
              {t('product.messageTelegram')}
            </a>
            
            <a 
              href={`tel:${CONTACTS.PHONE_NUMBER}`}
              className="flex items-center justify-center gap-3 w-full py-5 bg-black text-white rounded-2xl font-bold transition-transform active:scale-95"
            >
              <Phone size={20} />
              {t('product.callDirectly')}
            </a>
          </div>

          <div className="text-center">
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-2 font-black">{t('product.adminSupportTitle')}</p>
            <p className="text-sm font-medium text-gray-500 italic">{t('product.adminSupportQuote')}</p>
          </div>
        </div>
      </Modal>
    </div>
  );
};

const ShoppingBag = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);

export default ProductDetail;
