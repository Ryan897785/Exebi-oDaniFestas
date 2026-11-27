import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { BRINQUEDOS, buscarBrinquedo } from '../../dados/brinquedos';
import { criarLinkWhatsapp } from '../../dados/contato';

@Component({
  selector: 'app-orcamento',
  standalone: false,
  styleUrl: './orcamento.scss',
  templateUrl: './orcamento.html',
})
export class Orcamento {
  protected readonly brinquedos = BRINQUEDOS;

  // Campos do formulário
  protected readonly nome = signal('');
  protected readonly data = signal('');
  protected readonly bairro = signal('');
  protected readonly mensagem = signal('');
  protected readonly limiteMensagem = 160;
  protected readonly escolhidos = signal<string[]>([]);

  protected readonly enviado = signal(false);
  // Data de hoje no formato do campo de data (AAAA-MM-DD), para não deixar escolher dia que já passou
  protected readonly hoje = new Date().toLocaleDateString('sv-SE');

  constructor() {
    // Veio do botão "Quero este" de um brinquedo (/orcamento?brinquedo=id):
    // deixa esse brinquedo já marcado, e a pessoa pode desmarcar ou marcar outros
    inject(ActivatedRoute)
      .queryParamMap.pipe(takeUntilDestroyed(inject(DestroyRef)))
      .subscribe((params) => {
        const brinquedo = buscarBrinquedo(params.get('brinquedo'));
        if (brinquedo && !this.escolhidos().includes(brinquedo.nome)) {
          this.escolhidos.update((lista) => [...lista, brinquedo.nome]);
        }
      });
  }

  protected alternarBrinquedo(nome: string): void {
    this.escolhidos.update((lista) =>
      lista.includes(nome) ? lista.filter((n) => n !== nome) : [...lista, nome],
    );
  }

  // Monta a mensagem com os dados do formulário e abre o WhatsApp
  protected enviar(): void {
    this.enviado.set(true);
    if (!this.nome().trim() || !this.data() || !this.bairro().trim()) return;

    const linhas = [
      'Oi, tudo bem?',
      'Vim pelo site e gostaria de fazer um orçamento para a minha festa!',
      '',
      `*Nome:* ${this.nome().trim()}`,
      `*Data da festa:* ${formatarData(this.data())}`,
      `*Local:* ${this.bairro().trim()}`,
    ];
    if (this.escolhidos().length) linhas.push(`*Brinquedos:* ${this.escolhidos().join(', ')}`);
    if (this.mensagem().trim()) linhas.push('', `*Observação:* ${this.mensagem().trim()}`);
    linhas.push('', 'Fico no aguardo. Obrigado(a)!');

    window.open(criarLinkWhatsapp(linhas.join('\n')), '_blank', 'noopener');
  }
}

function formatarData(data: string): string {
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}
