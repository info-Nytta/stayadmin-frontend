import { Component, Input, OnChanges } from '@angular/core';
import { UpcomingArrival } from '../../models/summary.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-arrival-card',
  styleUrl: './arrival-card.scss',
  templateUrl: './arrival-card.html',
})

export class ArrivalCard implements OnChanges {
  @Input({ required: true })
  public arrival!: UpcomingArrival;

  public imageFailed = false;

  public ngOnChanges(): void {
    this.imageFailed = false;
  }
}
