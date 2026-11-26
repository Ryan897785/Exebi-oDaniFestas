import { Component, computed, signal } from '@angular/core';
import { BRINQUEDOS, CATEGORIAS, Categoria } from '../../dados/brinquedos';

@Component({
  selector: 'app-brinquedos',
  standalone: false,
  styleUrl: './brinquedos.scss',
  templateUrl: './brinquedos.html',
})
export class Brinquedos {
  protected readonly categorias: ('Todos' | Categoria)[] = ['Todos', ...CATEGORIAS];

  protected readonly filtro = signal<'Todos' | Categoria>('Todos');
  protected readonly busca = signal('');

  protected readonly brinquedosFiltrados = computed(() => {
    const filtro = this.filtro();
    const termo = normalizar(this.busca().trim());

    return BRINQUEDOS.filter(
      (b) =>
        (filtro === 'Todos' || b.categoria === filtro) &&
        (!termo || normalizar(`${b.nome} ${b.descricao}`).includes(termo)),
    );
  });

  protected limparFiltros(): void {
    this.filtro.set('Todos');
    this.busca.set('');
  }
}

// Ignora acentos e maiúsculas na busca ("toboga" encontra "Tobogã")
function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
