import { Component, inject, ChangeDetectorRef, OnInit, DestroyRef } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { StayService } from '../../services/stay.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-stay-edit-page',
  styleUrl: './stay-edit-page.scss',
  templateUrl: './stay-edit-page.html',
})
export class StayEditPage implements OnInit {
  private route = inject(ActivatedRoute);
  private readonly stayService = inject(StayService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);

  public imageFailed = false;
  public isSaving = false;
  public saveError = '';

  public stayId = this.route.snapshot.paramMap.get('id');

  public stayForm = new FormGroup({
    name: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/) ]}),
    location: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)]}),
    category: new FormControl('', {nonNullable: true, validators: [Validators.required]}),
    address: new FormControl('', {nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)]}),
    description: new FormControl('', {nonNullable: true}),
    imageUrl: new FormControl('', {nonNullable: true}),

    roomPrices: new FormGroup({
      Standard: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(0),
      ]),
      Superior: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(0),
      ]),
      Family: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(0),
      ]),
    }),
  });


  public ngOnInit(): void {
    const id = this.stayId;

  this.stayForm.controls.imageUrl.valueChanges
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(() => {
      this.imageFailed = false;
      this.cdr.markForCheck();
    });

    if (id === null) { return; }

    this.stayForm.disable();

    this.stayService.getStay(id).subscribe({
      next: (stay) => {
        this.stayForm.reset(stay);
        this.stayForm.enable();
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.saveError = error.status === 404
          ? 'A szálláshely nem található.'
          : 'A szálláshely adatainak betöltése nem sikerült.';

        this.cdr.markForCheck();
      },
    });
  }



  public onSubmit(): void {
    if (this.isSaving || this.stayForm.disabled) { return; }

    this.saveError = '';
    this.stayForm.markAllAsTouched();

    if (this.stayForm.invalid) { return; }

    const data = this.stayForm.getRawValue();
    const { Standard, Superior, Family } = data.roomPrices;

    if (Standard === null || Superior === null || Family === null) { return; }

    const payload = {
      ...data,
      roomPrices: { Standard, Superior, Family },
    };

    this.isSaving = true;

    const request = this.stayId !== null
      ? this.stayService.updateStay(this.stayId, payload)
      : this.stayService.createStay(payload);

    request.subscribe({
      next: () => {
        this.isSaving = false;
        this.cdr.markForCheck();
        this.router.navigateByUrl('/stays');
      },
      error: (error) => {
        this.isSaving = false;

        this.saveError = error.status === 401
          ? 'A bejelentkezés érvénytelen vagy lejárt. Jelentkezz be újra!'
          : 'A mentés nem sikerült. Ellenőrizd az adatokat, és próbáld újra!';

        this.cdr.markForCheck();
      },
    });
  }



}
