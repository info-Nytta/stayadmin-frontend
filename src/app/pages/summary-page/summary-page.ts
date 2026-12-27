import { Component } from '@angular/core';
import { TodaySummary, RecentBooking } from '../../models/summary.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-summary-page',
  styleUrl: './summary-page.scss',
  templateUrl: './summary-page.html',
})
export class SummaryPage {
  public selectedStayId = '';

  public totalBookingsByStay: Record<string, number> = {
    '1': 12,
    '2': 8,
  };


  public get selectedTotalBookings(): number {
    if (this.selectedStayId !== '') {
      return this.totalBookingsByStay[this.selectedStayId];
    }
    let total = 0;
    for (const count of Object.values(this.totalBookingsByStay)) {
      total += count;
    }
    return total;
  }

  public todayLabel = new Intl.DateTimeFormat('hu-HU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(new Date());


  public todayByStay: Record<string, TodaySummary> = {
    '1': {
      booked: 5,
      checkIns: 2,
      checkOuts: 1,
    },
    '2': {
      booked: 3,
      checkIns: 1,
      checkOuts: 2,
    },
  };

  public get selectedToday(): TodaySummary {
    if (this.selectedStayId !== '') {
      return this.todayByStay[this.selectedStayId];
    }
    const total: TodaySummary = {
      booked: 0,
      checkIns: 0,
      checkOuts: 0,
    };
    for (const summary of Object.values(this.todayByStay)) {
      total.booked += summary.booked;
      total.checkIns += summary.checkIns;
      total.checkOuts += summary.checkOuts;
    }
    return total;
  }


  // szűrés, rendezés, 4 legfrissebbre
  public get selectedRecentBookings(): RecentBooking[] {
    const filtered = this.recentBookings.filter(
      booking =>
        this.selectedStayId === '' ||
        booking.propertyId === this.selectedStayId
    );
    filtered.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    );
    return filtered.slice(0, 4);
  }










// ideiglenes adatok az ellenőrzéshez

  public recentBookings: RecentBooking[] = [
    {
      id: '1048',
      guestName: 'Kovács Anna',
      propertyId: '1',
      propertyName: 'Levendula Hotel',
      start: '2027-01-10',
      end: '2027-01-13',
      createdAt: '2026-12-27T10:30:00',
    },
    {
      id: '1047',
      guestName: 'Nagy Péter',
      propertyId: '2',
      propertyName: 'Panoráma Panzió',
      start: '2027-01-15',
      end: '2027-01-18',
      createdAt: '2026-12-27T09:15:00',
    },
    {
      id: '1046',
      guestName: 'Tóth Dóra',
      propertyId: '1',
      propertyName: 'Levendula Hotel',
      start: '2027-01-08',
      end: '2027-01-11',
      createdAt: '2026-12-26T16:00:00',
    },
    {
      id: '1045',
      guestName: 'Szabó Eszter',
      propertyId: '2',
      propertyName: 'Panoráma Panzió',
      start: '2027-01-20',
      end: '2027-01-22',
      createdAt: '2026-12-26T11:45:00',
    },
    {
      id: '1044',
      guestName: 'Kiss Tamás',
      propertyId: '1',
      propertyName: 'Levendula Hotel',
      start: '2027-02-01',
      end: '2027-02-05',
      createdAt: '2026-12-25T14:20:00',
    },
  ];








}
