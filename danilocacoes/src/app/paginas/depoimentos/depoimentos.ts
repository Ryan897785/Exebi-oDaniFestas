import { Component } from '@angular/core';

interface Depoimento {
  nome: string;
  festa: string;
  texto: string;
}

@Component({
  selector: 'app-depoimentos',
  standalone: false,
  styleUrl: './depoimentos.scss',
  templateUrl: './depoimentos.html',
})
export class Depoimentos {
  // ATENÇÃO: estes depoimentos são EXEMPLOS para mostrar o visual.
  // Troque pelos depoimentos reais dos clientes (nome, tipo de festa e o que falaram)
  // antes de colocar o site no ar.
  protected readonly depoimentos: Depoimento[] = [
    {
      nome: 'Nome do cliente (exemplo)',
      festa: 'Aniversário de 5 anos',
      texto:
        'Exemplo de depoimento: as crianças não saíram do pula-pula! Chegaram no horário, montaram tudo e foram super atenciosos.',
    },
    {
      nome: 'Nome do cliente (exemplo)',
      festa: 'Festa no condomínio',
      texto:
        'Exemplo de depoimento: o tobogã foi o sucesso da festa. Brinquedo limpinho e atendimento rápido pelo WhatsApp.',
    },
    {
      nome: 'Nome do cliente (exemplo)',
      festa: 'Aniversário de 8 anos',
      texto:
        'Exemplo de depoimento: alugamos a cama elástica e o carrinho de pipoca. Tudo perfeito, já vou alugar de novo!',
    },
  ];

  protected readonly estrelas = [1, 2, 3, 4, 5];
}
