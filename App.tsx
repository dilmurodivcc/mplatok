
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Contacts from './pages/Contacts';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-white text-gray-900 flex flex-col">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/contacts" element={<Contacts />} />
          </Routes>
        </div>
        <BottomNav />
      </div>
    </HashRouter>
  );
};

export default App;
