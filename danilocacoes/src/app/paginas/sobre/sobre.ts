import { Component } from '@angular/core';
import { CIDADE } from '../../dados/contato';

@Component({
  selector: 'app-sobre',
  standalone: false,
  styleUrl: './sobre.scss',
  templateUrl: './sobre.html',
})
export class Sobre {
  protected readonly cidade = CIDADE;

  // Tempo de empresa (aparece no selo da foto e no texto). Atualize todo ano.
  protected readonly anosDeEmpresa = 6;

  protected readonly diferenciais = [
    {
      icone: 'fa-solid fa-truck',
      titulo: 'Entrega e montagem',
      texto: 'Levamos, montamos e retiramos tudo. Você só aproveita a festa.',
    },
    {
      icone: 'fa-solid fa-shield-heart',
      titulo: 'Segurança',
      texto: 'Brinquedos revisados, com redes e telas de proteção.',
    },
    {
      icone: 'fa-solid fa-pump-soap',
      titulo: 'Higiene',
      texto: 'Tudo limpo e higienizado antes de cada festa.',
    },
    {
      icone: 'fa-brands fa-whatsapp',
      titulo: 'Atendimento rápido',
      texto: 'Orçamento sem complicação, direto pelo WhatsApp.',
    },
  ];

  // Tipos de eventos que a empresa atende
  protected readonly eventos = [
    {
      icone: 'fa-solid fa-cake-candles',
      titulo: 'Festas particulares',
      texto: 'Aniversários, festas infantis e celebrações familiares.',
    },
    {
      icone: 'fa-solid fa-briefcase',
      titulo: 'Eventos corporativos',
      texto: 'Eventos empresariais, confraternizações e ações especiais de empresas.',
    },
    {
      icone: 'fa-solid fa-school',
      titulo: 'Eventos escolares',
      texto: 'Festas escolares, comemorações e atividades recreativas.',
    },
    {
      icone: 'fa-solid fa-people-group',
      titulo: 'Eventos abertos ao público',
      texto: 'Festivais, festas comunitárias e eventos em espaços públicos.',
    },
  ];
}
