import React from 'react';
import { products } from '../lib/products';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  return (
    <main className="container mx-auto px-4 py-6 pb-24 md:pb-12 min-h-screen relative">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export default Home;
