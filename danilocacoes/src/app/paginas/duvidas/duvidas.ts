import { Component } from '@angular/core';
import { CIDADE } from '../../dados/contato';

@Component({
  selector: 'app-duvidas',
  standalone: false,
  styleUrl: './duvidas.scss',
  templateUrl: './duvidas.html',
})
export class Duvidas {
  // Confira se as respostas batem com o jeito que a Dani Festas trabalha e ajuste à vontade.
  protected readonly perguntas = [
    {
      pergunta: 'Como faço um orçamento?',
      resposta:
        'É só chamar a gente no WhatsApp! Conte a data, o endereço da festa e quais brinquedos você quer, que a gente responde rapidinho.',
    },
    {
      pergunta: 'Quais regiões vocês atendem?',
      resposta: `Atendemos ${CIDADE} e região. Se a sua festa for em outra cidade, fale com a gente para confirmar.`,
    },
    {
      pergunta: 'Vocês entregam e montam os brinquedos?',
      resposta:
        'Sim! Nossa equipe leva, monta e depois retira tudo. Você não precisa se preocupar com nada.',
    },
    {
      pergunta: 'Com quanto tempo de antecedência devo reservar?',
      resposta:
        'Quanto antes, melhor, principalmente para festas de fim de semana e datas comemorativas, que costumam lotar.',
    },
    {
      pergunta: 'Os infláveis precisam de energia elétrica?',
      resposta:
        'Sim. Os infláveis usam um motor que fica ligado o tempo todo, então é preciso ter uma tomada perto do local de montagem.',
    },
    {
      pergunta: 'Quanto espaço preciso para os brinquedos?',
      resposta:
        'Depende do brinquedo. O Tobogã Inflável, por exemplo, ocupa 5m x 3,5m e tem 4,5m de altura. Pergunte no WhatsApp que te ajudamos a escolher o ideal para o seu espaço.',
    },
  ];
}
