import { Component } from '@angular/core';
import { BRINQUEDOS } from '../../dados/brinquedos';

@Component({
  selector: 'app-inicio',
  standalone: false,
  styleUrl: './inicio.scss',
  templateUrl: './inicio.html',
})
export class Inicio {
  // Brinquedos marcados com "destaque: true" em dados/brinquedos.ts
  protected readonly destaques = BRINQUEDOS.filter((b) => b.destaque).slice(0, 4);
}
