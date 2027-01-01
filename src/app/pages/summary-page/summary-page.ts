import { Component, ChangeDetectorRef, inject, OnInit } from '@angular/core';
import { UpcomingArrival, StayOverview } from '../../models/summary.model';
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
  public isStaysLoading = true;

  public ngOnInit(): void {
    this.stayService.getAllStays().subscribe({
      next: (stays) => {
      this.stays = stays;
      this.isStaysLoading = false;
      const firstStay = stays[0];
      if (firstStay) { this.onStayChange(firstStay.id); }
      this.cdr.markForCheck();
    },
      error: (error) => {
        this.isStaysLoading = false;
        this.staysError = error.status === 401
          ? 'A bejelentkezés érvénytelen vagy lejárt. Jelentkezz be újra!'
          : 'A szálláshelyek betöltése nem sikerült.';

        this.cdr.markForCheck();
      },
    });
  }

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

  public get selectedRecentBookings(): StayOverview['recentBookings'] {
    return this.overview?.recentBookings ?? [];
  }

  
  public get selectedUpcomingArrivals(): UpcomingArrival[] {
    return this.overview?.upcomingCheckIns ?? [];
  }


}
