import { Component } from '@angular/core';
import { criarLinkWhatsapp } from '../../dados/contato';

// Botão verde do WhatsApp que fica fixo no canto da tela em todas as páginas
@Component({
  selector: 'app-whatsapp-flutuante',
  standalone: false,
  template: `
    <a class="flutuante" [href]="linkWhatsapp" target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp">
      <i class="fa-brands fa-whatsapp"></i>
    </a>
  `,
  styles: `
    @use 'tema' as *;

    .flutuante {
      position: fixed;
      right: 20px;
      bottom: 20px;
      z-index: 200;
      display: grid;
      place-items: center;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background-color: $verde;
      color: $branco;
      font-size: 2rem;
      text-decoration: none;
      box-shadow: 0 6px 20px rgba(31, 174, 75, 0.5);
      transition: transform 0.2s, background-color 0.2s;

      &:hover {
        background-color: $verde-escuro;
      }

      @media (hover: hover) {
        &:hover {
          transform: scale(1.08);
        }
      }

      // No celular: um pouco menor e respeitando a barra de gestos do iPhone
      @media (max-width: 640px) {
        right: 16px;
        bottom: max(16px, env(safe-area-inset-bottom));
        width: 54px;
        height: 54px;
        font-size: 1.8rem;
      }
    }
  `,
})
export class WhatsappFlutuante {
  protected readonly linkWhatsapp = criarLinkWhatsapp();
}
