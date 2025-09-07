import { Product } from './types';

export const WHATSAPP_PHONE_NUMBER = '6285705877175'; // Ganti dengan nomor WhatsApp tujuan Anda

export const products: Product[] = [
  {
    id: 2,
    name: 'Americano',
    description: 'Espresso kaya rasa yang diencerkan dengan air panas, menonjolkan profil biji kopi asli.',
    price: 12000,
    image: 'https://i0.wp.com/emilylaurae.com/wp-content/uploads/2022/09/iced-americano-6.jpg?w=1200&ssl=1'
  },
  {
    id: 1,
    name: 'Kopi Susu Satwa',
    description: 'Espresso klasik berpadu dengan susu segar, menciptakan rasa yang lembut dan seimbang.',
    price: 15000,
    image: 'https://awsimages.detik.net.id/community/media/visual/2020/09/03/es-kopi-susu.jpeg?w=2122'
  },
  {
    id: 3,
    name: 'Kopi Aren',
    description: 'Perpaduan manis legit dari gula aren asli dengan espresso dan susu, favorit banyak orang.',
    price: 15000,
    image: 'https://img.herstory.co.id/articles/archive_20220826/kopi-20220826-125544.jpg'
  },
  {
    id: 4,
    name: 'Vanilla Latte',
    description: 'Espresso dan susu steam dengan sentuhan sirup vanila yang manis dan aromatik.',
    price: 15000,
    image: 'https://delightfulemade.com/wp-content/uploads/2023/06/Iced-vanilla-latte-recipe-8-735x1103.jpg'
  }
];