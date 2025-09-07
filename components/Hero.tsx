import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="text-center py-16 px-4 mb-8">
      <h1 
        className="text-5xl lg:text-6xl font-bold text-white tracking-tight animate-fade-in-down"
        style={{ textShadow: '2px 2px 10px rgba(251, 191, 36, 0.3)' }}
      >
        Secangkir Cerita, Sejuta Rasa
      </h1>
      <p 
        className="mt-4 text-lg lg:text-xl text-cream-100/90 max-w-2xl mx-auto animate-fade-in-down"
        style={{ animationDelay: '0.3s', opacity: 0 }}
      >
        Pesan kopi spesial favoritmu secara online. Cepat, mudah, dan siap diambil saat kamu tiba.
      </p>
    </div>
  );
};

export default Hero;
