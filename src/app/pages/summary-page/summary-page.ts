import { Component, ChangeDetectorRef, inject, OnInit } from '@angular/core';
import { TodaySummary, RecentBooking, UpcomingArrival, StayOverview } from '../../models/summary.model';
import { DatePipe } from '@angular/common';
import { ArrivalCard } from '../../components/arrival-card/arrival-card';
import { Stay } from '../../models/stay.model';
import { StayService } from '../../services/stay.service';

@Component({
  imports: [DatePipe, ArrivalCard],
  selector: 'app-summary-page',
  styleUrl: './summary-page.scss',
  templateUrl: './summary-page.html',
})

export class SummaryPage implements OnInit {
  public selectedStayId = '';
  public overview: StayOverview | null = null;
  public isOverviewLoading = false;
  public overviewError = '';

  private readonly stayService = inject(StayService);
  private readonly cdr = inject(ChangeDetectorRef);

  public stays: Stay[] = [];
  public staysError = '';


  public ngOnInit(): void {
    this.stayService.getAllStays().subscribe({
      next: (stays) => {
      this.stays = stays;

      const firstStay = stays[0];

      if (firstStay) { this.onStayChange(firstStay.id); }

      this.cdr.markForCheck();
    },
      error: (error) => {
        this.staysError = error.status === 401
          ? 'A bejelentkezés érvénytelen vagy lejárt. Jelentkezz be újra!'
          : 'A szálláshelyek betöltése nem sikerült.';

        this.cdr.markForCheck();
      },
    });
  }

  // ez nincs a feladatban, egy kósza ötlet volt

  // public totalBookingsByStay: Record<string, number> = {
  //   '1': 12,
  //   '2': 8,
  // };

  // public get selectedTotalBookings(): number {
  //   if (this.selectedStayId !== '') {
  //     return this.totalBookingsByStay[this.selectedStayId];
  //   }
  //   let total = 0;
  //   for (const count of Object.values(this.totalBookingsByStay)) {
  //     total += count;
  //   }
  //   return total;
  // }


  private fetchOverview(id: string): void {
    this.isOverviewLoading = true;
    this.overviewError = '';
    this.overview = null;
    this.cdr.markForCheck();

    this.stayService.getStayOverview(id).subscribe({
      next: (overview) => {
        this.overview = overview;
        this.isOverviewLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.isOverviewLoading = false;

        this.overviewError = error.status === 401
          ? 'A bejelentkezés érvénytelen vagy lejárt. Jelentkezz be újra!'
          : 'Az áttekintés betöltése nem sikerült.';

        this.cdr.markForCheck();
      },
    });
  }


  public onStayChange(id: string): void {
    this.selectedStayId = id;
    this.fetchOverview(id);
  }




  public todayLabel = new Intl.DateTimeFormat('hu-HU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  }).format(new Date());


  // public todayByStay: Record<string, TodaySummary> = {
  //   '1': {
  //     booked: 5,
  //     checkIns: 2,
  //     checkOuts: 1,
  //   },
  //   '2': {
  //     booked: 3,
  //     checkIns: 1,
  //     checkOuts: 2,
  //   },
  // };

  // public get selectedToday(): TodaySummary {
  //   if (this.selectedStayId !== '') {
  //     return this.todayByStay[this.selectedStayId];
  //   }
  //   const total: TodaySummary = {
  //     booked: 0,
  //     checkIns: 0,
  //     checkOuts: 0,
  //   };
  //   for (const summary of Object.values(this.todayByStay)) {
  //     total.booked += summary.booked;
  //     total.checkIns += summary.checkIns;
  //     total.checkOuts += summary.checkOuts;
  //   }
  //   return total;
  // }



  public get selectedRecentBookings(): StayOverview['recentBookings'] {
    return this.overview?.recentBookings ?? [];
  }

  
  public get selectedUpcomingArrivals(): UpcomingArrival[] {
    return this.overview?.upcomingCheckIns ?? [];
  }


  // ezt csak addik kell, amíg statikus adatokkal tesztelünk
  private dateFromToday(days: number): string {
    const date = new Date();
    date.setDate(date.getDate() + days);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }






}
