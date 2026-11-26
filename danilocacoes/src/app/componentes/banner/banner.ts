import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { criarLinkWhatsapp } from '../../dados/contato';

interface Slide {
  imagem: string;
  alt: string;
  titulo: string;
  destaque: string;
  faixa: string;
  subtitulo: string;
}

@Component({
  selector: 'app-banner',
  standalone: false,
  styleUrl: './banner.scss',
  templateUrl: './banner.html',
})
export class Banner implements OnInit, OnDestroy {
  protected readonly linkWhatsapp = criarLinkWhatsapp();

  protected readonly slides: Slide[] = [
    {
      imagem: 'imagens/Gemini_Generated_Image_46nzn846nzn846nz.jpg',
      alt: 'Brinquedo inflável colorido com touro mecânico montado em um gramado',
      titulo: 'Diversão',
      destaque: 'Garantida',
      faixa: 'para a sua Festa!',
      subtitulo: 'Aluguel de brinquedos com segurança, qualidade e muita alegria!',
    },
    {
      imagem: 'imagens/Gemini_Generated_Image_8touys8touys8tou.jpg',
      alt: 'Pula-pula inflável em formato de castelo com escorregador',
      titulo: 'Pula-Pula',
      destaque: 'Inflável',
      faixa: 'para todas as idades!',
      subtitulo: 'Brinquedos limpos, revisados e montados pela nossa equipe.',
    },
    {
      imagem: 'imagens/Gemini_Generated_Image_usqcm2usqcm2usqc.jpg',
      alt: 'Piscina de bolinhas com cobertura colorida, gangorras e escorregador',
      titulo: 'Piscina',
      destaque: 'de Bolinhas',
      faixa: 'e muito mais!',
      subtitulo: 'Monte o combo ideal de brinquedos para a sua festa.',
    },
    {
      imagem: 'imagens/Gemini_Generated_Image_6epm4y6epm4y6epm.jpg',
      alt: 'Piscina de bolinhas montada no quintal de uma festa infantil',
      titulo: 'Festa',
      destaque: 'Completa',
      faixa: 'sem preocupação!',
      subtitulo: 'Entregamos, montamos e retiramos. Você só aproveita!',
    },
    {
      imagem: 'imagens/Gemini_Generated_Image_rxy6n8rxy6n8rxy6.jpg',
      alt: 'Tobogã inflável vermelho, azul e amarelo montado no gramado de uma festa',
      titulo: 'Tobogã',
      destaque: 'Inflável',
      faixa: 'adrenalina na medida!',
      subtitulo: 'Subir, escorregar e repetir. A criançada não quer parar!',
    },
    {
      imagem: 'imagens/Gemini_Generated_Image_793xxu793xxu793x.jpg',
      alt: 'Cama elástica com rede de proteção colorida e escada montada em um gramado',
      titulo: 'Cama',
      destaque: 'Elástica',
      faixa: 'com rede de proteção!',
      subtitulo: 'Pulos altos com toda a segurança que a sua festa merece.',
    },
    {
      imagem: 'imagens/Gemini_Generated_Image_gx8cc0gx8cc0gx8c.jpeg',
      alt: 'Dois meninos brincando com bastões de espuma em cima de pedestais numa arena inflável colorida',
      titulo: 'Arena',
      destaque: 'Gladiador',
      faixa: 'quem fica de pé?',
      subtitulo: 'Disputa divertida com bastões de espuma, sem ninguém se machucar.',
    },
    {
      imagem: 'imagens/Gemini_Generated_Image_4u4pvy4u4pvy4u4p.jpg',
      alt: 'Tobogã inflável montado na beira de uma piscina com crianças na água',
      titulo: 'Tobogã',
      destaque: 'Aquático',
      faixa: 'para os dias de calor!',
      subtitulo: 'Montado na beira da piscina para uma festa refrescante.',
    },
    {
      imagem: 'imagens/Gemini_Generated_Image_absf9cabsf9cabsf.jpg',
      alt: 'Carrinho de pipoca listrado de vermelho e branco em uma festa',
      titulo: 'Pipoca',
      destaque: 'e Algodão Doce',
      faixa: 'o docinho da festa!',
      subtitulo: 'Carrinhos de pipoca e algodão doce para adoçar a festa.',
    },
  ];

  protected readonly atual = signal(0);

  private readonly intervaloMs = 6000;
  private timer?: ReturnType<typeof setInterval>;

  // Posição onde o dedo encostou, para detectar o deslizar no celular/tablet
  private toqueX = 0;
  private toqueY = 0;

  ngOnInit(): void {
    this.iniciarAutoplay();
  }

  ngOnDestroy(): void {
    this.pararAutoplay();
  }

  protected anterior(): void {
    this.irPara(this.atual() - 1);
  }

  protected proximo(): void {
    this.irPara(this.atual() + 1);
  }

  protected irPara(indice: number): void {
    const total = this.slides.length;
    this.atual.set((indice + total) % total);
    this.iniciarAutoplay();
  }

  protected inicioToque(evento: TouchEvent): void {
    const toque = evento.changedTouches[0];
    this.toqueX = toque.clientX;
    this.toqueY = toque.clientY;
    this.pararAutoplay();
  }

  protected fimToque(evento: TouchEvent): void {
    const toque = evento.changedTouches[0];
    const dx = toque.clientX - this.toqueX;
    const dy = toque.clientY - this.toqueY;

    // Só troca o slide se o movimento foi mais para o lado do que para cima/baixo
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        this.proximo();
      } else {
        this.anterior();
      }
    } else {
      this.iniciarAutoplay();
    }
  }

  protected pararAutoplay(): void {
    clearInterval(this.timer);
    this.timer = undefined;
  }

  protected iniciarAutoplay(): void {
    this.pararAutoplay();
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    this.timer = setInterval(() => {
      this.atual.update((i) => (i + 1) % this.slides.length);
    }, this.intervaloMs);
  }
}
