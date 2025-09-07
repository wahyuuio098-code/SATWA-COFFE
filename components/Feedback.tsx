import React from 'react';
import { FeedbackIcon } from './Icons';

// URL Google Form yang dituju saat tombol diklik
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdN_83kzEXoHeGeEOQjL2hn4QrlN9NvWfV2xO9SeYnoXHCrow/viewform?usp=header";

const Feedback: React.FC = () => {
  return (
    <div className="bg-coffee-800/70 backdrop-blur-sm rounded-lg shadow-2xl p-6 border border-white/10">
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
        <FeedbackIcon className="w-6 h-6 mr-3 text-yellow-400" />
        Kritik & Saran
      </h2>
      <p className="text-cream-100/80 mb-4 text-sm">
        Kami ingin mendengar masukan Anda untuk membuat Satwa Coffee lebih baik. Klik tombol di bawah untuk mengisi formulir.
      </p>
      
      <a
        href={GOOGLE_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-yellow-500 hover:bg-yellow-600 text-coffee-900 font-bold py-3 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center"
        aria-label="Buka formulir Kritik dan Saran di tab baru"
      >
        kritik&saran
      </a>
    </div>
  );
};

export default Feedback;