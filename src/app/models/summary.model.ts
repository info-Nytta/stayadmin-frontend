export interface TodaySummary {
  booked: number;
  checkIns: number;
  checkOuts: number;
}

export interface RecentBooking {
  id: string;
  guestName: string;
  propertyId: string;
  propertyName: string;
  start: string;
  end: string;
  createdAt: string;
}

export interface UpcomingArrival {
  id: string;
  propertyId: string;
  imageUrl: string;
  guestName: string;
  propertyName: string;
  date: string;
}