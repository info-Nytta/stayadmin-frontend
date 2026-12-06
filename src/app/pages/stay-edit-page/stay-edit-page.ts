import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-stay-edit-page',
  styleUrl: './stay-edit-page.scss',
  templateUrl: './stay-edit-page.html',
})
export class StayEditPage {
  private route = inject(ActivatedRoute);

  public stayId = this.route.snapshot.paramMap.get('id');

  public stayForm = new FormGroup({
    name: new FormControl('', Validators.required),
    location: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
    description: new FormControl(''),
    imageUrl: new FormControl(''),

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

  public onSubmit(): void {
    this.stayForm.markAllAsTouched();

    if (this.stayForm.invalid) {
      return;
    }
    console.log(this.stayForm.getRawValue());
  }

}
