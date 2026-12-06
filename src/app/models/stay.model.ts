export interface Stay {
  id: string;
  imageUrl: string;
  name: string;
  location: string;
  category: string;
}

export interface StayDetails extends Stay {
  address: string;
  description: string;
  roomPrices: {
    Standard: number;
    Superior: number;
    Family: number;
  };
}