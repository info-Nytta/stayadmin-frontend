import { Component, Input } from '@angular/core';
import { Stay } from '../../models/stay.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-stay-card',
  imports: [RouterLink],
  templateUrl: './stay-card.html',
  styleUrl: './stay-card.scss',
})
export class StayCard {
  @Input({ required: true })
  public stay!: Stay;

  public readonly categoryLabels: Record<string, string> = {
    Hotel: 'Hotel',
    Pension: 'Panzió',
    Apartment: 'Apartman',
    Guesthouse: 'Vendégház',
  };

}