import { Component, computed, input } from '@angular/core';
import { Brinquedo } from '../../dados/brinquedos';
import { criarLinkWhatsapp } from '../../dados/contato';

@Component({
  selector: 'app-card-brinquedo',
  standalone: false,
  styleUrl: './card-brinquedo.scss',
  templateUrl: './card-brinquedo.html',
})
export class CardBrinquedo {
  readonly brinquedo = input.required<Brinquedo>();

  protected readonly linkOrcamento = computed(() =>
    criarLinkWhatsapp(`Olá! Vim pelo site e gostaria de um orçamento do ${this.brinquedo().nome}.`),
  );
}
