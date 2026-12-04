import { Component, Input } from '@angular/core';
import { Stay } from '../../models/stay.model';

@Component({
  selector: 'app-stay-card',
  imports: [],
  templateUrl: './stay-card.html',
  styleUrl: './stay-card.scss',
})
export class StayCard {
  @Input({ required: true })
  public stay!: Stay;
}