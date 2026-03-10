import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  full_name: string | null;
  username: string | null;
  phone: string | null;
  avatar_url: string | null;
  state: string | null;
  is_verified: boolean;
  seller_rating: number;
  total_sales: number;
  is_admin: boolean;
  created_at: string;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  icon: string;
  description: string;
};

export type Listing = {
  id: string;
  seller_id: string;
  title: string;
  description: string | null;
  price: number;
  original_price: number | null;
  category_id: number | null;
  condition: string | null;
  state: string;
  city: string | null;
  images: string[];
  status: 'active' | 'sold' | 'paused' | 'pending' | 'rejected';
  is_featured: boolean;
  is_boosted: boolean;
  boost_expires_at: string | null;
  views: number;
  saves: number;
  created_at: string;
  updated_at: string;
  seller?: Profile;
  category?: Category;
};

export type Message = {
  id: string;
  listing_id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
  sender?: Profile;
  receiver?: Profile;
  listing?: Listing;
};

export type Review = {
  id: string;
  reviewer_id: string;
  seller_id: string;
  listing_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  reviewer?: Profile;
};

export type SavedListing = {
  id: string;
  user_id: string;
  listing_id: string;
  created_at: string;
  listing?: Listing;
};

export const formatNaira = (amount: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

export const CATEGORIES = [
  { id: 1, name: 'Electronics & Tech', slug: 'electronics', icon: '📱' },
  { id: 2, name: 'Vehicles & Transport', slug: 'vehicles', icon: '🚗' },
  { id: 3, name: 'Property & Real Estate', slug: 'property', icon: '🏠' },
  { id: 4, name: 'Fashion & Beauty', slug: 'fashion', icon: '👗' },
  { id: 5, name: 'Home & Garden', slug: 'home-garden', icon: '🛋️' },
  { id: 6, name: 'Jobs & Services', slug: 'services', icon: '💼' },
  { id: 7, name: 'Agriculture & Food', slug: 'agriculture', icon: '🌾' },
  { id: 8, name: 'Sports & Leisure', slug: 'sports', icon: '⚽' },
];
