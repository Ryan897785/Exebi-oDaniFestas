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
      nome: 'Cliente (exemplo)',
      festa: 'Aniversário de 5 anos',
      texto:
        'As crianças não saíram do pula-pula castelo a tarde inteira! Chegaram antes do horário, montaram tudo rapidinho e ainda explicaram os cuidados. Recomendo demais.',
    },
    {
      nome: 'Cliente (exemplo)',
      festa: 'Festa no condomínio',
      texto:
        'O tobogã inflável foi o sucesso da festa, teve fila o dia todo. Brinquedo limpinho e o atendimento pelo WhatsApp foi muito rápido.',
    },
    {
      nome: 'Cliente (exemplo)',
      festa: 'Aniversário de 8 anos',
      texto:
        'Alugamos a cama elástica e o carrinho de pipoca. Tudo chegou certinho e os convidados adoraram a pipoca feita na hora. Já vou alugar de novo!',
    },
  ];

  protected readonly estrelas = [1, 2, 3, 4, 5];
}
