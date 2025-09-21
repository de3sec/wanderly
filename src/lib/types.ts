export type Money = {
  amount: number;
  currency: string;
};

export type Image = {
  url: string;
  alt: string;
};

export type Location = {
  city: string;
  country: string;
  lat: number;
  lng: number;
};

export type ItineraryItem = {
  time?: string;
  title: string;
  description?: string;
};

export type Experience = {
  id: string;
  slug: string;
  title: string;
  summary?: string;
  heroImage: Image;
  gallery?: Image[];
  location: Location;
  categories: string[];
  priceFrom: Money;
  duration: string;
  rating: number;
  reviewCount: number;
  itinerary?: ItineraryItem[];
  inclusions?: string[];
  exclusions?: string[];
  provider?: string;
};

export type Review = {
  id: string;
  experienceId: string;
  rating: number;
  text: string;
  date: string;
  user: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
};

export type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED";

export type Booking = {
  id: string;
  experienceId: string;
  date: string;
  guests: number;
  totalPrice: Money;
  status: BookingStatus;
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  body: string;
  coverImage: Image;
  relatedExperiences?: string[];
};

export type AvailableDay = {
  date: string; // YYYY-MM-DD
  available: boolean;
  price?: Money;
}; 