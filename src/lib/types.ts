export interface Pitch {
  id: string;
  name: string;
  location: string;
  pricePerHour: number;
  imageUrl: string;
  imageHint: string;
  amenities: string[];
  description: string;
  size: '5-a-side' | '7-a-side' | '11-a-side';
}

export interface Booking {
  id: string;
  pitchId: string;
  pitchName: string;
  pitchImage: string;
  pitchImageHint: string;
  userId: string;
  date: Date;
  startTime: string;
  endTime: string;
  status: 'confirmed' | 'cancelled' | 'past';
}
