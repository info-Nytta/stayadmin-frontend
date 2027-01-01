import { ChangeDetectorRef, Component, inject, OnInit, DestroyRef } from '@angular/core';
import { Stay } from '../../models/stay.model';
import { StayCard } from '../../components/stay-card/stay-card';
import { RouterLink } from '@angular/router';
import { StayService } from '../../services/stay.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subscription } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-stays-page',
  imports: [StayCard, RouterLink, ReactiveFormsModule],
  templateUrl: './stays-page.html',
  styleUrl: './stays-page.scss',
})

export class StaysPage implements OnInit {

  private staysRequest: Subscription | null = null;
  private readonly stayService = inject(StayService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);
  
  private readonly formBuilder = inject(FormBuilder);
  public readonly filterForm = this.formBuilder.nonNullable.group({
    name: '',
    category: '',
  });


  public stays: Stay[] = [];
  public isLoading = false;
  public loadError = '';
  public isDeleting = false;
  public deleteError = '';

  public ngOnInit(): void {
    this.fetchStays();

    this.filterForm.controls.name.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.fetchStays();
      });
  }



  public fetchStays(): void {
    this.staysRequest?.unsubscribe();

    this.isLoading = true;
    this.loadError = '';
    this.cdr.markForCheck();

    const { name, category } = this.filterForm.getRawValue();

    this.staysRequest = this.stayService.getAllStays(name, category)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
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


  public deleteStay(id: string): void {
    if (this.isDeleting) { return; }

    this.isDeleting = true;
    this.deleteError = '';

    this.stayService.deleteStay(id).subscribe({
      next: () => {
        this.isDeleting = false;
        this.fetchStays();
      },
      error: (error) => {
        this.isDeleting = false;

        this.deleteError = error.status === 401
          ? 'A bejelentkezés érvénytelen vagy lejárt. Jelentkezz be újra!'
          : 'A szálláshely törlése nem sikerült. Próbáld újra később!';

        this.cdr.markForCheck();
      },
    });
  }





}