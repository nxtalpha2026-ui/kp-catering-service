export interface BusinessInfo {
  name: string;
  brandName: string;
  contactName?: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  address: string;
  landmark: string;
  email: string;
  aboutStory: string;
  aboutHighlights: string[];
  aboutPrimaryImage?: string;
  aboutSecondaryImage?: string;
  logoUrl?: string;
  ownerImageUrl?: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroVideoUrl?: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
  stats: {
    label: string;
    value: string;
    description: string;
  }[];
}

export interface CateringService {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  image: string;
  order: number;
  badge?: string;
  features: string[];
  sampleMenu: {
    category: string;
    items: string[];
  }[];
  guestCapacity: string;
}

export type GalleryCategory =
  | 'All'
  | 'Wedding Catering'
  | 'Traditional South Indian Food'
  | 'Vegetarian Food'
  | 'Non-Vegetarian Food'
  | 'Birthday Events'
  | 'Engagement Functions'
  | 'Corporate Events'
  | 'Food Arrangements and Decorations';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  caption?: string;
  isFeatured?: boolean;
  createdAt: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  category: string;
  videoUrl: string;
  thumbnailUrl?: string;
  isYoutube?: boolean;
  isLocal?: boolean;
  createdAt: string;
}

export type EnquiryStatus = 'new' | 'contacted' | 'confirmed' | 'completed' | 'archived';

export interface CustomerEnquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  guestsCount: number;
  message?: string;
  serviceRequested?: string;
  status: EnquiryStatus;
  createdAt: string;
  adminNotes?: string;
}

export interface DatabaseSchema {
  businessInfo: BusinessInfo;
  services: CateringService[];
  gallery: GalleryItem[];
  videos: VideoItem[];
  enquiries: CustomerEnquiry[];
}
