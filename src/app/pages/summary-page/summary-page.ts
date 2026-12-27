import { Component } from '@angular/core';
import { TodaySummary } from '../../models/today-summary.model';

@Component({
  imports: [],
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

}
