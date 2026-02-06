
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { formatPrice } from '../lib/utils';
import Badge from './Badge';
import { useTranslation } from 'react-i18next';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t } = useTranslation();
  const productName = t(`products.${product.id}.name`, { defaultValue: product.name });
  const materialLabel = t(`materials.${product.material}`, { defaultValue: product.material });
  const colorLabel = t(`colors.${product.color}`, { defaultValue: product.color });

  return (
    <Link 
      to={`/product/${product.slug}`}
      className="group flex flex-col bg-white overflow-hidden animate-in fade-in duration-500 "
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img 
          src={product.images[0]} 
          alt={productName}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110 rounded-[20px]"
          loading="lazy"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && <Badge>{t('badges.new')}</Badge>}
          {product.isPopular && <Badge variant="black">{t('badges.popular')}</Badge>}
        </div>
      </div>
      <div className="py-3 flex flex-col">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-1">{productName}</h3>
        <p className="text-xs text-gray-500 mt-0.5">{materialLabel} • {colorLabel}</p>
        <p className="text-sm font-bold text-[#D4AF37] mt-1">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
