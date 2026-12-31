import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Stay } from '../../models/stay.model';
import { StayCard } from '../../components/stay-card/stay-card';
import { RouterLink } from '@angular/router';
import { StayService } from '../../services/stay.service';

@Component({
  selector: 'app-stays-page',
  imports: [StayCard, RouterLink],
  templateUrl: './stays-page.html',
  styleUrl: './stays-page.scss',
})
export class StaysPage implements OnInit {
  private readonly stayService = inject(StayService);
  private readonly cdr = inject(ChangeDetectorRef);

  public stays: Stay[] = [];
  public isLoading = false;
  public loadError = '';


  public ngOnInit(): void {
    this.fetchStays();
  }

  private fetchStays(): void {
    this.isLoading = true;
    this.loadError = '';

    this.stayService.getAllStays().subscribe({
      next: (stays) => {
        this.stays = stays;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.stays = [];
        this.isLoading = false;

        this.loadError = error.status === 401
          ? 'A bejelentkezés érvénytelen vagy lejárt. Jelentkezz be újra!'
          : 'A szálláshelyek betöltése nem sikerült. Próbáld újra később!';

        this.cdr.markForCheck();
      },
    });
  }



}