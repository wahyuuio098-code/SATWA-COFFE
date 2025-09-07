import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import CartItem from './CartItem';
import { CartIcon, CheckCircleIcon } from './Icons';
import { WHATSAPP_PHONE_NUMBER } from '../constants';

const Cart: React.FC = () => {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [isOrderSuccessful, setIsOrderSuccessful] = useState(false);

  const handleCheckout = () => {
    if (cartItems.length === 0 || !customerName.trim() || !customerAddress.trim()) return;

    // 1. Format pesan untuk WhatsApp
    const orderItems = cartItems.map(item => `- ${item.name} (x${item.quantity})`).join('\n');
    const message = `
Halo Satwa Coffee, saya mau pesan:

*Nama:* ${customerName}
*Alamat:* ${customerAddress}
${customerNotes.trim() ? `*Catatan:* ${customerNotes}\n` : ''}
*Pesanan:*
${orderItems}

*Total Harga:* Rp${totalPrice.toLocaleString('id-ID')}

Terima kasih!
    `.trim();

    // 2. Buat URL WhatsApp
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;

    // 3. Buka WhatsApp di tab baru
    window.open(whatsappUrl, '_blank');

    // 4. Tampilkan pesan sukses dan reset formulir
    setIsOrderSuccessful(true);

    setTimeout(() => {
        setIsOrderSuccessful(false);
        clearCart();
        setCustomerName('');
        setCustomerAddress('');
        setCustomerNotes('');
    }, 3000);
  };

  const isCheckoutDisabled = cartItems.length === 0 || !customerName.trim() || !customerAddress.trim() || isOrderSuccessful;

  return (
    <div className="bg-coffee-800/70 backdrop-blur-sm rounded-lg shadow-2xl p-6 border border-white/10">
      <div className="flex items-center justify-between mb-4 border-b border-coffee-700 pb-4">
        <h2 className="text-2xl font-bold text-white flex items-center">
            <CartIcon className="w-6 h-6 mr-3 text-yellow-400" />
            Keranjang Anda
        </h2>
        {cartItems.length > 0 && !isOrderSuccessful && (
            <button 
                onClick={clearCart}
                className="text-sm text-cream-100/60 hover:text-red-500 transition-colors"
            >
                Kosongkan Semua
            </button>
        )}
      </div>
      
      {isOrderSuccessful ? (
        <div className="flex flex-col items-center justify-center text-center py-8 animate-fade-in-bounce">
          <CheckCircleIcon className="w-16 h-16 text-green-400 mb-4" />
          <h3 className="text-2xl font-bold text-white">PESANAN SUKSES</h3>
          <p className="text-cream-100/80 mt-2">Terima kasih! Pesanan Anda sedang disiapkan.</p>
        </div>
      ) : (
        <>
          {cartItems.length === 0 ? (
            <p className="text-cream-100/60 text-center py-8">Keranjang Anda kosong.</p>
          ) : (
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
              {cartItems.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
          )}

          {cartItems.length > 0 && (
            <div className="mt-6 border-t border-coffee-700 pt-6">
              <div className="flex justify-between text-lg mb-2">
                <span className="text-cream-100">Total Barang:</span>
                <span className="font-semibold text-white">{totalItems}</span>
              </div>
              <div className="flex justify-between text-2xl font-bold">
                <span className="text-white">Total Harga:</span>
                <span className="text-yellow-400">Rp{totalPrice.toLocaleString('id-ID')}</span>
              </div>
              
              {/* Customer Details Form */}
              <div className="space-y-4 my-6">
                <div>
                  <label htmlFor="customerName" className="block text-sm font-medium text-cream-100/80 mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="customerName"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-coffee-900/50 border border-coffee-700 rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    placeholder="Masukkan nama Anda"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="customerAddress" className="block text-sm font-medium text-cream-100/80 mb-1">
                    Alamat Pengiriman
                  </label>
                  <input
                    type="text"
                    id="customerAddress"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    className="w-full bg-coffee-900/50 border border-coffee-700 rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    placeholder="Masukkan alamat lengkap"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="customerNotes" className="block text-sm font-medium text-cream-100/80 mb-1">
                    Catatan (Opsional)
                  </label>
                  <textarea
                    id="customerNotes"
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    rows={2}
                    className="w-full bg-coffee-900/50 border border-coffee-700 rounded-md p-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    placeholder="Contoh: Kopi less sugar, dll."
                  />
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={isCheckoutDisabled}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-coffee-900 font-bold py-3 px-4 rounded-lg transition-colors duration-300 disabled:bg-coffee-700 disabled:cursor-not-allowed"
              >
                Buat Pesanan via WhatsApp
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Cart;