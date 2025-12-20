
import { Trip, SiteConfig, Category, Testimonial, GalleryImage } from '../types';
import { TRIPS as initialTrips } from '../constants';

const TRIPS_KEY = 'yupiknik_trips';
const CONFIG_KEY = 'yupiknik_config';
const TESTIMONIALS_KEY = 'yupiknik_testimonials';
const GALLERY_KEY = 'yupiknik_gallery';
const ADMIN_PASSWORD_KEY = 'yupiknik_admin_password';

const defaultConfig: SiteConfig = {
  heroTitle: 'TRAVEL BETTER WITH US.',
  heroSubtitle: 'Nikmati kebebasan berpetualang dengan kurasi destinasi eksklusif. YUPIKNIK hadir untuk pengalaman trip yang lebih bermakna.',
  heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2500',
  waNumber: '6281234567890'
};

const initialTestimonials: Testimonial[] = [
  { id: '1', name: 'Rangga', role: 'Adventure Enthusiast', content: 'Pengalaman ke Labuan Bajo bareng YUPIKNIK nggak terlupakan. Guide-nya ramah dan fotografer-nya pro!', avatar: 'https://i.pravatar.cc/150?u=rangga' },
  { id: '2', name: 'Salsa', role: 'Solo Traveler', content: 'Awalnya ragu ikut open trip sendirian, tapi di sini dapet temen baru yang asik-asik banget.', avatar: 'https://i.pravatar.cc/150?u=salsa' }
];

const initialGallery: GalleryImage[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1506929113675-4ea30ee03464?auto=format&fit=crop&q=80&w=600', caption: 'Sunset in Padar' },
  { id: '2', url: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80&w=600', caption: 'Bali Vibes' },
  { id: '3', url: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=600', caption: 'Mountain Mist' },
  { id: '4', url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600', caption: 'Lake Reflection' }
];

export const storageService = {
  getTrips: (): Trip[] => {
    const saved = localStorage.getItem(TRIPS_KEY);
    return saved ? JSON.parse(saved) : initialTrips;
  },
  saveTrips: (trips: Trip[]) => {
    localStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
  },
  getConfig: (): SiteConfig => {
    const saved = localStorage.getItem(CONFIG_KEY);
    return saved ? JSON.parse(saved) : defaultConfig;
  },
  saveConfig: (config: SiteConfig) => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  },
  getTestimonials: (): Testimonial[] => {
    const saved = localStorage.getItem(TESTIMONIALS_KEY);
    return saved ? JSON.parse(saved) : initialTestimonials;
  },
  saveTestimonials: (t: Testimonial[]) => {
    localStorage.setItem(TESTIMONIALS_KEY, JSON.stringify(t));
  },
  getGallery: (): GalleryImage[] => {
    const saved = localStorage.getItem(GALLERY_KEY);
    return saved ? JSON.parse(saved) : initialGallery;
  },
  saveGallery: (g: GalleryImage[]) => {
    localStorage.setItem(GALLERY_KEY, JSON.stringify(g));
  },
  getAdminPassword: (): string => {
    return localStorage.getItem(ADMIN_PASSWORD_KEY) || 'admin123';
  },
  saveAdminPassword: (newPassword: string) => {
    localStorage.setItem(ADMIN_PASSWORD_KEY, newPassword);
  }
};
