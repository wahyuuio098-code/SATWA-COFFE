import React from 'react';
import { Product } from '../types';
import { useCart } from '../hooks/useCart';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-coffee-800/70 backdrop-blur-sm rounded-lg overflow-hidden shadow-lg transform hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 ease-in-out flex flex-col border border-white/10 hover:border-yellow-500/50 hover:shadow-2xl hover:shadow-yellow-500/10">
      <img className="w-full h-48 object-cover" src={product.image} alt={product.name} />
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
        <p className="text-cream-100/80 text-sm mb-4 flex-grow">{product.description}</p>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-2xl font-bold text-yellow-400">Rp{product.price.toLocaleString('id-ID')}</span>
          <button
            onClick={() => addToCart(product)}
            className="bg-yellow-500 hover:bg-yellow-600 text-coffee-900 font-bold py-2 px-4 rounded-full transition-all duration-300 active:scale-95"
          >
            Tambah ke Keranjang
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;