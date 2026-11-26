import { Component } from '@angular/core';
import {
  CIDADE,
  HORARIO,
  LINKS_MENU,
  REDES_SOCIAIS,
  TELEFONE_TEXTO,
  criarLinkWhatsapp,
} from '../../dados/contato';

@Component({
  selector: 'app-rodape',
  standalone: false,
  styleUrl: './rodape.scss',
  templateUrl: './rodape.html',
})
export class Rodape {
  protected readonly links = LINKS_MENU;
  protected readonly redes = REDES_SOCIAIS;
  protected readonly linkWhatsapp = criarLinkWhatsapp();
  protected readonly telefone = TELEFONE_TEXTO;
  protected readonly cidade = CIDADE;
  protected readonly horario = HORARIO;
  protected readonly ano = new Date().getFullYear();
}
