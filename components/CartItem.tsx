import React, { useState, useEffect } from 'react';
import { CartItem as CartItemType } from '../types';
import { useCart } from '../hooks/useCart';
import { PlusIcon, MinusIcon, TrashIcon } from './Icons';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const [isExiting, setIsExiting] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Trigger enter animation shortly after mount
    const timer = setTimeout(() => setIsMounted(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleRemove = () => {
    setIsExiting(true);
    // Wait for the animation to finish before removing from context
    setTimeout(() => {
      removeFromCart(item.id);
    }, 300); // This duration should match the CSS transition duration
  };

  const handleUpdateQuantity = (newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemove();
    } else {
      updateQuantity(item.id, newQuantity);
    }
  };
  
  // Dynamic classes for enter/exit animations
  const animationClasses = isMounted && !isExiting
    ? 'opacity-100 translate-x-0'
    : 'opacity-0 -translate-x-4';

  return (
    <div className={`flex items-center justify-between bg-coffee-900/50 p-3 rounded-md transition-all duration-300 ease-in-out ${animationClasses}`}>
      <div className="flex items-center space-x-3">
        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
        <div>
          <h4 className="font-semibold text-white">{item.name}</h4>
          <p className="text-sm text-cream-100/70">Rp{item.price.toLocaleString('id-ID')}</p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2 bg-coffee-800 rounded-full p-1">
          <button 
            onClick={() => handleUpdateQuantity(item.quantity - 1)}
            className="p-1 rounded-full hover:bg-coffee-700 transition-colors"
            aria-label={`Kurangi jumlah ${item.name}`}
          >
            <MinusIcon className="w-4 h-4" />
          </button>
          <span className="w-6 text-center font-semibold" aria-live="polite">{item.quantity}</span>
          <button 
            onClick={() => handleUpdateQuantity(item.quantity + 1)}
            className="p-1 rounded-full hover:bg-coffee-700 transition-colors"
            aria-label={`Tambah jumlah ${item.name}`}
          >
            <PlusIcon className="w-4 h-4" />
          </button>
        </div>
        <button 
          onClick={handleRemove} 
          className="text-cream-100/60 hover:text-red-500 transition-colors"
          aria-label={`Hapus ${item.name} dari keranjang`}
        >
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;