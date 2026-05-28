export interface PopularVenue {
  id: number;
  name: string;
  price: number;
  rating: number;
  booking_type: string;
  slug: string;
  photo: string;
  city: string;
  district: string;
  category: {
    id: number;
    name: string;
  };
}


export interface OwnerVenue {
  id: number;
  name: string;
  slug: string;

  booking_type: string;

  price: number;
  rating: number;

  status: string;
  is_featured: boolean;

  city?: string;
  district?: string;
  address?: string;

  category: {
    id: number;
    name: string;
  };

  thumbnail?: string;

  photos?: {
    id: number;
    link: string;
    is_primary: boolean;
  }[];
}

export interface OwnerVenueDetail {
  id: number;
  name: string;
  slug: string;
  description: string;

  booking_type: string;
  price: number;
  discount: number;
  capacity_people: number;

  phone_number?: string;
  instagram?: string;
  whatsapp?: string;

  gmaps_link?: string;

  status: string;
  is_featured: boolean;

  category: {
    id: number;
    name: string;
  };

  photos: {
    id: number;
    link: string;
    is_primary: boolean;
  }[];
}

export interface CreateVenuePayload {
  name: string;
  category_id: number;

  booking_type: string;

  description: string;

  price: number;
  discount?: number;

  capacity_people: number;

  phone_number?: string;
  instagram?: string;
  whatsapp?: string;

  gmaps_link?: string;

  is_featured?: boolean;
}