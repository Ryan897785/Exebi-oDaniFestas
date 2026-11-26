import { Component, signal } from '@angular/core';
import {
  CIDADE,
  HORARIO,
  LINKS_MENU,
  REDES_SOCIAIS,
  TELEFONE_TEXTO,
  criarLinkWhatsapp,
} from '../../dados/contato';

@Component({
  selector: 'app-header',
  standalone: false,
  styleUrl: './header.scss',
  templateUrl: './header.html',
  host: {
    '(document:keydown.escape)': 'fecharMenu()',
    '(window:resize)': 'aoRedimensionar()',
  },
})
export class Header {
  protected readonly links = LINKS_MENU;
  protected readonly redes = REDES_SOCIAIS;
  protected readonly linkWhatsapp = criarLinkWhatsapp();
  protected readonly telefone = TELEFONE_TEXTO;
  protected readonly cidade = CIDADE;
  protected readonly horario = HORARIO;

  protected readonly menuAberto = signal(false);

  protected alternarMenu(): void {
    this.menuAberto.update((aberto) => !aberto);
  }

  protected fecharMenu(): void {
    this.menuAberto.set(false);
  }

  // Ao girar o tablet/aumentar a janela, o menu de celular não fica aberto "perdido"
  protected aoRedimensionar(): void {
    if (this.menuAberto() && window.innerWidth > 1024) {
      this.fecharMenu();
    }
  }
}
