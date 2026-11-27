// Dados de contato usados em várias partes do site. Mude aqui e muda em todo lugar.

export const WHATSAPP_NUMERO = '5515981361985';
export const TELEFONE_TEXTO = '(15) 98136-1985';
export const CIDADE = 'Sorocaba/SP';
export const HORARIO = 'Seg a Sab - 10h às 18h';

// Coloque aqui os links das redes sociais (ex: 'https://instagram.com/danifestas').
// Apague a linha da rede que vocês não usam.
export const REDES_SOCIAIS = [
  { nome: 'Instagram', icone: 'fa-brands fa-instagram', link: '#' },
  { nome: 'Facebook', icone: 'fa-brands fa-facebook', link: '#' },
  { nome: 'TikTok', icone: 'fa-brands fa-tiktok', link: '#' },
  { nome: 'YouTube', icone: 'fa-brands fa-youtube', link: '#' },
];

// Itens do menu (topo e rodapé)
export const LINKS_MENU: { rota: string; texto: string; semPagina?: boolean }[] = [
  { rota: '/', texto: 'Início' },
  { rota: '/brinquedos', texto: 'Brinquedos' },
  // semPagina: true -> o botão aparece no menu, mas ainda não leva a lugar nenhum.
  // Quando a página ficar pronta, apague o "semPagina: true" e crie a rota em app-routing-module.ts
  { rota: '/sobre', texto: 'Sobre Nós' },
  { rota: '/depoimentos', texto: 'Depoimentos' },
  { rota: '/duvidas', texto: 'Dúvidas' },
  { rota: '/orcamento', texto: 'Orçamento' },
];

export function criarLinkWhatsapp(
  mensagem = 'Olá! Vim pelo site e gostaria de fazer um orçamento.',
): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
