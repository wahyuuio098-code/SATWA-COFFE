
import React from 'react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Feedback from './components/Feedback';
import Hero from './components/Hero';
import { products } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen text-white font-sans">
      <Header />
      <main className="container mx-auto p-4 lg:p-8">
        <Hero />
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          
          {/* Left Column: Products */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-6 text-yellow-400">Kopi Kami</h2>
            <ProductList products={products} />
          </div>

          {/* Right Column: Cart & AI Tools */}
          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <div className="sticky top-8 space-y-8">
              <Cart />
              <Feedback />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;