import { Component, input } from '@angular/core';

// Faixa colorida no topo das páginas internas, com o título e o caminho (Início > Página)
@Component({
  selector: 'app-cabecalho-pagina',
  standalone: false,
  styleUrl: './cabecalho-pagina.scss',
  templateUrl: './cabecalho-pagina.html',
})
export class CabecalhoPagina {
  readonly titulo = input.required<string>();
  readonly subtitulo = input('');
  // Página "do meio" no caminho, ex: Início > Brinquedos > Tobogã
  readonly paiTexto = input('');
  readonly paiRota = input('');
}
