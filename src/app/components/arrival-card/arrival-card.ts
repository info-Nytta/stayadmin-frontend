import { Component, Input } from '@angular/core';
import { UpcomingArrival } from '../../models/summary.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-arrival-card',
  styleUrl: './arrival-card.scss',
  templateUrl: './arrival-card.html',
})
export class ArrivalCard {
  @Input({ required: true })
  public arrival!: UpcomingArrival;
}
