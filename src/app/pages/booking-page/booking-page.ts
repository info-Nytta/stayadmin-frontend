import { Component, ChangeDetectorRef, inject, OnInit } from '@angular/core';
import { Booking } from '../../models/booking.model';
import { DatePipe } from '@angular/common';
import { BookingService } from '../../services/booking.service';

@Component({
  imports: [DatePipe],
  selector: 'app-booking-page',
  styleUrl: './booking-page.scss',
  templateUrl: './booking-page.html',
})

export class BookingPage implements OnInit {

  private readonly bookingService = inject(BookingService);
  private readonly cdr = inject(ChangeDetectorRef);

  public bookings: Booking[] = [];
  public isLoading = false;
  public loadError = '';
  public isUpdating = false;
  public actionError = '';

  public ngOnInit(): void {
    this.fetchBookings();
  }

  private fetchBookings(): void {
    this.isLoading = true;
    this.loadError = '';
    this.cdr.markForCheck();

    this.bookingService.getAllBookings().subscribe({
      next: (bookings) => {
        this.bookings = bookings;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.bookings = [];
        this.isLoading = false;

        this.loadError = error.status === 401
          ? 'A bejelentkezés érvénytelen vagy lejárt. Jelentkezz be újra!'
          : 'A foglalások betöltése nem sikerült. Próbáld újra később!';

        this.cdr.markForCheck();
      },
    });
  }
    public statusLabels = {
      Pending: 'Függőben',
      Confirmed: 'Visszaigazolt',
      Cancelled: 'Lemondva',
    };

    public selectedStatus = '';
    public get filteredBookings(): Booking[] {
      return this.bookings.filter(
        booking =>
          this.selectedStatus === '' ||
          booking.status === this.selectedStatus
      );
    }

    public get pendingCount(): number {
      return this.bookings.filter(
        booking => booking.status === 'Pending'
      ).length;
    }

    public get confirmedCount(): number {
      return this.bookings.filter(
        booking => booking.status === 'Confirmed'
      ).length;
    }

    public get cancelledCount(): number {
      return this.bookings.filter(
        booking => booking.status === 'Cancelled'
      ).length;
    }


  public confirmBooking(booking: Booking): void {
    if (this.isUpdating || booking.status !== 'Pending') { return; }

    const confirmed = confirm(`Biztosan visszaigazolod ${booking.guestName} foglalását?`);

    if (!confirmed) { return; }

    this.isUpdating = true;
    this.actionError = '';

    this.bookingService.confirmBooking(booking.id).subscribe({
      next: () => {
        this.isUpdating = false;
        this.fetchBookings();
      },
      error: (error) => {
        this.isUpdating = false;

        this.actionError = error.status === 401
          ? 'A bejelentkezés érvénytelen vagy lejárt. Jelentkezz be újra!'
          : 'A foglalás visszaigazolása nem sikerült. Próbáld újra később!';

        this.cdr.markForCheck();
      },
    });
  }    


  public cancelBooking(booking: Booking): void {
    if (
      this.isUpdating ||
      (booking.status !== 'Pending' && booking.status !== 'Confirmed')
    ) {
      return;
    }

    const confirmed = confirm( `Biztosan lemondod ${booking.guestName} foglalását?`);

    if (!confirmed) {return; }

    this.isUpdating = true;
    this.actionError = '';

    this.bookingService.cancelBooking(booking.id).subscribe({
      next: () => {
        this.isUpdating = false;
        this.fetchBookings();
      },
      error: (error) => {
        this.isUpdating = false;

        this.actionError = error.status === 401
          ? 'A bejelentkezés érvénytelen vagy lejárt. Jelentkezz be újra!'
          : 'A foglalás lemondása nem sikerült. Próbáld újra később!';

        this.cdr.markForCheck();
      },
    });
  }

  
}
