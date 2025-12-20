
import { Trip, Category } from './types';

export const TRIPS: Trip[] = [
  {
    id: '1',
    title: 'Pesona Labuan Bajo',
    location: 'Nusa Tenggara Timur',
    price: 3500000,
    duration: '3D2N',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&q=80&w=800',
    category: Category.BEACH,
    description: 'Jelajahi keindahan Pulau Komodo, Pink Beach, dan sunset di Pulau Padar.',
    date: '15 - 17 Okt 2024'
  },
  {
    id: '2',
    title: 'Misty Morning Bromo',
    location: 'Jawa Timur',
    price: 1250000,
    duration: '2D1N',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?auto=format&fit=crop&q=80&w=800',
    category: Category.MOUNTAIN,
    description: 'Saksikan kemegahan kawah Bromo dan lautan pasir yang ikonik.',
    date: '20 - 21 Okt 2024'
  },
  {
    id: '3',
    title: 'Ubud Spiritual Journey',
    location: 'Bali',
    price: 2800000,
    duration: '4D3N',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800',
    category: Category.CULTURAL,
    description: 'Ketenangan jiwa di tengah sawah terasering dan pusat seni Ubud.',
    date: '25 - 28 Okt 2024'
  },
  {
    id: '4',
    title: 'Raja Ampat Paradise',
    location: 'Papua Barat',
    price: 8500000,
    duration: '5D4N',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=800',
    category: Category.BEACH,
    description: 'Surga bawah laut terakhir di dunia dengan keanekaragaman hayati tertinggi.',
    date: '02 - 06 Nov 2024'
  },
  {
    id: '5',
    title: 'Dieng Above the Clouds',
    location: 'Jawa Tengah',
    price: 950000,
    duration: '2D1N',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1544070078-a212eda27b49?auto=format&fit=crop&q=80&w=800',
    category: Category.MOUNTAIN,
    description: 'Negeri di atas awan dengan pesona Telaga Warna dan Candi Arjuna.',
    date: '10 - 11 Nov 2024'
  },
  {
    id: '6',
    title: 'City Lights Singapore',
    location: 'Singapore',
    price: 4200000,
    duration: '3D2N',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1525625239514-46d9bba79799?auto=format&fit=crop&q=80&w=800',
    category: Category.CITY,
    description: 'Petualangan urban modern di Jewel Changi dan Gardens by the Bay.',
    date: '18 - 20 Nov 2024'
  }
];
