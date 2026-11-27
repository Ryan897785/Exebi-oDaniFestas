import { Component, input } from '@angular/core';
import { Brinquedo } from '../../dados/brinquedos';

@Component({
  selector: 'app-card-brinquedo',
  standalone: false,
  styleUrl: './card-brinquedo.scss',
  templateUrl: './card-brinquedo.html',
})
export class CardBrinquedo {
  readonly brinquedo = input.required<Brinquedo>();
}
