
export interface Trip {
  id: string;
  title: string;
  location: string;
  price: number;
  duration: string;
  rating: number;
  image: string;
  category: 'Beach' | 'Mountain' | 'City' | 'Cultural';
  description: string;
  date: string;
  itinerary?: string[];
  includes?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

export interface SiteConfig {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  waNumber: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export enum Category {
  BEACH = 'Beach',
  MOUNTAIN = 'Mountain',
  CITY = 'City',
  CULTURAL = 'Cultural'
}
