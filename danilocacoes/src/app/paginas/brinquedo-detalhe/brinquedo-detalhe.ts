import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { BRINQUEDOS, buscarBrinquedo } from '../../dados/brinquedos';
import { criarLinkWhatsapp } from '../../dados/contato';

@Component({
  selector: 'app-brinquedo-detalhe',
  standalone: false,
  styleUrl: './brinquedo-detalhe.scss',
  templateUrl: './brinquedo-detalhe.html',
})
export class BrinquedoDetalhe {
  private readonly id = toSignal(inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('id'))));

  protected readonly brinquedo = computed(() => buscarBrinquedo(this.id() ?? null));

  // Outros brinquedos da mesma categoria
  protected readonly relacionados = computed(() => {
    const atual = this.brinquedo();
    if (!atual) return [];
    return BRINQUEDOS.filter((b) => b.categoria === atual.categoria && b.id !== atual.id).slice(0, 3);
  });

  protected readonly linkOrcamento = computed(() => {
    const atual = this.brinquedo();
    return criarLinkWhatsapp(
      atual ? `Olá! Vim pelo site e gostaria de um orçamento do ${atual.nome}.` : undefined,
    );
  });

  constructor() {
    const titulo = inject(Title);
    effect(() => {
      const atual = this.brinquedo();
      titulo.setTitle(`${atual?.nome ?? 'Brinquedo não encontrado'} | Dani Festas Locações`);
    });
  }
}
