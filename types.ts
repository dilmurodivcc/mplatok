
export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: "UZS";
  images: string[];
  color: string;
  material: string;
  isNew: boolean;
  isPopular: boolean;
  description: string;
}

export interface FilterState {
  q: string;
  colors: string[];
  materials: string[];
  minPrice: string;
  maxPrice: string;
  isNew: boolean;
}

export const CONTACTS = {
  PHONE_NUMBER: "+998901234567",
  TELEGRAM_USERNAME: "mplatok_admin",
  getTelegramLink: (message?: string) => {
    const base = "https://t.me/mplatok_admin";
    if (message) {
      return `${base}?text=${encodeURIComponent(message)}`;
    }
    return base;
  }
};
