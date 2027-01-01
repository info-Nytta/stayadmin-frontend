import { Component, Input, EventEmitter, Output, OnChanges } from '@angular/core';
import { Stay } from '../../models/stay.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-stay-card',
  imports: [RouterLink],
  templateUrl: './stay-card.html',
  styleUrl: './stay-card.scss',
})
export class StayCard implements OnChanges {
  @Input({ required: true })
  public stay!: Stay;

  public readonly categoryLabels: Record<string, string> = {
    Hotel: 'Hotel',
    Pension: 'Panzió',
    Apartment: 'Apartman',
    Guesthouse: 'Vendégház',
  };


  @Output()
  public deleteRequested = new EventEmitter<string>();

  public onDelete(): void {
    const confirmed = window.confirm(
      `Biztosan törlöd ezt a szálláshelyet: ${this.stay.name}?\n\n` +
      'A hozzá tartozó foglalások is törlődnek.'
    );

    if (confirmed) {
      this.deleteRequested.emit(this.stay.id);
    }
  }


  public imageFailed = false;
  public ngOnChanges(): void {
    this.imageFailed = false;
  }


}