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
  imageUrl: string;
  guestName: string;
  propertyName: string;
  date: string;
}


export interface StayOverview {
  today: TodaySummary;
  recentBookings: Omit<RecentBooking, 'propertyId' | 'createdAt'>[];
  upcomingCheckIns: UpcomingArrival[];
}