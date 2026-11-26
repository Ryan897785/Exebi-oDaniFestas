import { Component, signal } from '@angular/core';
import { BRINQUEDOS } from '../../dados/brinquedos';
import { CIDADE, HORARIO, TELEFONE_TEXTO, criarLinkWhatsapp } from '../../dados/contato';

@Component({
  selector: 'app-contato',
  standalone: false,
  styleUrl: './contato.scss',
  templateUrl: './contato.html',
})
export class Contato {
  protected readonly linkWhatsapp = criarLinkWhatsapp();
  protected readonly telefone = TELEFONE_TEXTO;
  protected readonly cidade = CIDADE;
  protected readonly horario = HORARIO;
  protected readonly brinquedos = BRINQUEDOS;

  // Campos do formulário
  protected readonly nome = signal('');
  protected readonly data = signal('');
  protected readonly bairro = signal('');
  protected readonly mensagem = signal('');
  protected readonly escolhidos = signal<string[]>([]);

  protected readonly enviado = signal(false);
  // Data de hoje no formato do campo de data (AAAA-MM-DD), para não deixar escolher dia que já passou
  protected readonly hoje = new Date().toLocaleDateString('sv-SE');

  protected alternarBrinquedo(nome: string): void {
    this.escolhidos.update((lista) =>
      lista.includes(nome) ? lista.filter((n) => n !== nome) : [...lista, nome],
    );
  }

  // Monta a mensagem com os dados do formulário e abre o WhatsApp
  protected enviar(): void {
    this.enviado.set(true);
    if (!this.nome().trim() || !this.data()) return;

    const linhas = [
      'Olá! Vim pelo site e gostaria de um orçamento.',
      '',
      `*Nome:* ${this.nome().trim()}`,
      `*Data da festa:* ${formatarData(this.data())}`,
    ];
    if (this.bairro().trim()) linhas.push(`*Local:* ${this.bairro().trim()}`);
    if (this.escolhidos().length) linhas.push(`*Brinquedos:* ${this.escolhidos().join(', ')}`);
    if (this.mensagem().trim()) linhas.push('', this.mensagem().trim());

    window.open(criarLinkWhatsapp(linhas.join('\n')), '_blank', 'noopener');
  }
}

function formatarData(data: string): string {
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}
