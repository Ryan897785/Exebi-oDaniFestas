import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Brinquedos } from './paginas/brinquedos/brinquedos';
import { BrinquedoDetalhe } from './paginas/brinquedo-detalhe/brinquedo-detalhe';
import { NaoEncontrada } from './paginas/nao-encontrada/nao-encontrada';
import { Sobre } from './paginas/sobre/sobre';
import { Depoimentos } from './paginas/depoimentos/depoimentos';
import { Duvidas } from './paginas/duvidas/duvidas';
import { Orcamento } from './paginas/orcamento/orcamento';

// Cada item do menu abre uma página (rota) diferente
const routes: Routes = [
  { path: '', component: Inicio, title: 'Dani Festas Locações | Aluguel de brinquedos em Sorocaba' },
  { path: 'brinquedos', component: Brinquedos, title: 'Brinquedos | Dani Festas Locações' },
  { path: 'brinquedos/:id', component: BrinquedoDetalhe, title: 'Brinquedo | Dani Festas Locações' },
  { path: 'sobre', component: Sobre, title: 'Sobre Nós | Dani Festas Locações' },
  { path: 'depoimentos', component: Depoimentos, title: 'Depoimentos | Dani Festas Locações' },
  { path: 'duvidas', component: Duvidas, title: 'Dúvidas | Dani Festas Locações' },
  { path: 'orcamento', component: Orcamento, title: 'Orçamento | Dani Festas Locações' },
  { path: '**', component: NaoEncontrada, title: 'Página não encontrada | Dani Festas Locações' },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      // Ao trocar de página, volta para o topo
      scrollPositionRestoration: 'top',
      anchorScrolling: 'enabled',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
