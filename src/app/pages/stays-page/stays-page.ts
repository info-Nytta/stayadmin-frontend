import { Component } from '@angular/core';
import { Stay } from '../../models/stay.model';

@Component({
  selector: 'app-stays-page',
  imports: [],
  templateUrl: './stays-page.html',
  styleUrl: './stays-page.scss',
})
export class StaysPage {
  public stays: Stay[] = [
    {
      id: '1',
      imageUrl: '/icons/szallashely.svg',
      name: 'Levendula Hotel',
      location: 'Budapest',
      category: 'Hotel',
    },
    {
      id: '2',
      imageUrl: '/icons/szallashely.svg',
      name: 'Panoráma Panzió',
      location: 'Eger',
      category: 'Pension',
    },
  ];
}