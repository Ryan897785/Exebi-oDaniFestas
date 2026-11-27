import { TestBed } from '@angular/core/testing';
import { AppModule } from './app-module';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('deve criar o app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('deve mostrar os links do menu', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = (fixture.nativeElement as HTMLElement).querySelectorAll('.nav__link');
    expect(Array.from(links).map((l) => l.textContent?.trim())).toEqual([
      'Início',
      'Brinquedos',
      'Sobre Nós',
      'Depoimentos',
      'Dúvidas',
      'Orçamento',
    ]);
  });
});
