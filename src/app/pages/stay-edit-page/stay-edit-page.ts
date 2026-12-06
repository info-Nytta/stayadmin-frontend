import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-stay-edit-page',
  styleUrl: './stay-edit-page.scss',
  templateUrl: './stay-edit-page.html',
})
export class StayEditPage {
  private route = inject(ActivatedRoute);

  public stayId = this.route.snapshot.paramMap.get('id');

}
