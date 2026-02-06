
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('ru-RU').format(price) + ' UZS';
};

export const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(' ');
};
