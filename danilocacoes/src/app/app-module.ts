import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

// Componentes que aparecem em várias páginas
import { Header } from './componentes/header/header';
import { Rodape } from './componentes/rodape/rodape';
import { Banner } from './componentes/banner/banner';
import { CabecalhoPagina } from './componentes/cabecalho-pagina/cabecalho-pagina';
import { CardBrinquedo } from './componentes/card-brinquedo/card-brinquedo';
import { ChamadaOrcamento } from './componentes/chamada-orcamento/chamada-orcamento';
import { WhatsappFlutuante } from './componentes/whatsapp-flutuante/whatsapp-flutuante';

// Páginas
import { Inicio } from './paginas/inicio/inicio';
import { Brinquedos } from './paginas/brinquedos/brinquedos';
import { BrinquedoDetalhe } from './paginas/brinquedo-detalhe/brinquedo-detalhe';
// Páginas que o parceiro vai terminar: continuam declaradas, mas sem rota e fora do menu
import { Sobre } from './paginas/sobre/sobre';
import { Depoimentos } from './paginas/depoimentos/depoimentos';
import { Duvidas } from './paginas/duvidas/duvidas';
import { Contato } from './paginas/contato/contato';
import { NaoEncontrada } from './paginas/nao-encontrada/nao-encontrada';

@NgModule({
  declarations: [
    App,
    Header,
    Rodape,
    Banner,
    CabecalhoPagina,
    CardBrinquedo,
    ChamadaOrcamento,
    WhatsappFlutuante,
    Inicio,
    Brinquedos,
    BrinquedoDetalhe,
    Sobre,
    Depoimentos,
    Duvidas,
    Contato,
    NaoEncontrada,
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
