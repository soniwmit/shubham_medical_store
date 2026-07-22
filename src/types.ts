export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  details?: string[];
}

export interface CategoryItem {
  id: string;
  name: string;
  icon: string;
  count: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  role: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "store" | "shelves" | "products" | "equipment" | "front";
  imageUrl: string;
}

export interface ChooseUsItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Medicine {
  id: string;
  name: string;
  category: string;
  type: "Tablet" | "Capsule" | "Syrup" | "Injection" | "Equipment" | "Vitamins" | "Support" | "Care";
  price: string;
  requiresPrescription: boolean;
  description: string;
  usage: string;
}


