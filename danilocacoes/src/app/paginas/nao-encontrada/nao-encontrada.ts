import { Component } from '@angular/core';

// Página mostrada quando o endereço digitado não existe
@Component({
  selector: 'app-nao-encontrada',
  standalone: false,
  template: `
    <section class="erro">
      <p class="erro__codigo">404</p>
      <h1 class="erro__titulo">Ops! Essa página foi brincar e não voltou.</h1>
      <p class="erro__texto">O endereço que você acessou não existe ou mudou de lugar.</p>
      <div class="erro__acoes">
        <a class="erro__botao" routerLink="/">Voltar ao início</a>
        <a class="erro__link" routerLink="/brinquedos">Ver brinquedos</a>
      </div>
    </section>
  `,
  styles: `
    @use 'tema' as *;

    .erro {
      @include secao;
      min-height: 60vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      background-color: $lilas-fundo;
    }

    .erro__codigo {
      margin: 0;
      color: $rosa;
      font-size: clamp(5rem, 16vw, 9rem);
      font-weight: 900;
      line-height: 1;
      text-shadow: 6px 6px 0 $amarelo;
    }

    .erro__titulo {
      margin: 16px 0 8px;
      color: $roxo-escuro;
      font-size: clamp(1.5rem, 3.5vw, 2.2rem);
      font-weight: 900;
    }

    .erro__texto {
      margin: 0 0 28px;
      color: $roxo;
      font-weight: 700;
    }

    .erro__acoes {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 20px;
    }

    .erro__botao {
      @include botao-rosa;
    }

    .erro__link {
      color: $rosa;
      font-weight: 900;
    }
  `,
})
export class NaoEncontrada {}
