import { Component, input } from '@angular/core';
import { criarLinkWhatsapp } from '../../dados/contato';

// Faixa roxa "Garanta a data da sua festa!" usada no fim das páginas
@Component({
  selector: 'app-chamada-orcamento',
  standalone: false,
  styleUrl: './chamada-orcamento.scss',
  templateUrl: './chamada-orcamento.html',
})
export class ChamadaOrcamento {
  readonly titulo = input('Garanta a data da sua festa!');
  readonly texto = input('As datas de fim de semana acabam rápido.');

  protected readonly linkWhatsapp = criarLinkWhatsapp();
}
