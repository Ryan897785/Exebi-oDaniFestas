// Lista de brinquedos do site. Para adicionar um novo, copie um bloco e mude os dados.
// O "id" vira o endereço da página do brinquedo (ex: /brinquedos/toboga-inflavel).

export type Categoria = 'Infláveis' | 'Brincadeiras' | 'Barraquinhas';

export interface Brinquedo {
  id: string;
  nome: string;
  categoria: Categoria;
  imagem: string;
  alt: string;
  descricao: string;
  detalhes: string[];
  medidas?: string;
  idade?: string;
  destaque?: boolean;
}

export const CATEGORIAS: Categoria[] = ['Infláveis', 'Brincadeiras', 'Barraquinhas'];

export const BRINQUEDOS: Brinquedo[] = [
  {
    id: 'toboga-inflavel',
    nome: 'Tobogã Inflável',
    categoria: 'Infláveis',
    imagem: 'imagens/Gemini_Generated_Image_w6rqx2w6rqx2w6rq.jpg',
    alt: 'Tobogã inflável vermelho, azul e amarelo montado em um gramado',
    descricao: 'Tobogã gigante com escalada e descida rápida. Sucesso garantido com a criançada!',
    detalhes: ['Escalada com apoios para mãos e pés', 'Descida larga e acolchoada', 'Telas de proteção nas laterais'],
    medidas: '5m x 3,5m x 4,5m de altura',
    idade: 'A partir de 4 anos',
    destaque: true,
  },
  {
    id: 'toboagua-grande',
    nome: 'Toboágua Grande',
    categoria: 'Infláveis',
    imagem: 'imagens/Gemini_Generated_Image_4u4pvy4u4pvy4u4p.jpg',
    alt: 'Tobogã inflável montado na beira de uma piscina com crianças na água',
    descricao: 'Montado na beira da piscina: a turma escorrega direto na água. Perfeito para o verão!',
    detalhes: ['Ideal para festas na piscina', 'Material resistente à água', 'Montagem feita pela nossa equipe'],
    idade: 'A partir de 5 anos',
    destaque: true,
  },
  {
    id: 'toboagua-medio',
    nome: 'Toboágua Médio',
    categoria: 'Infláveis',
    imagem: 'imagens/toboagua-medio.jpg',
    alt: 'Tobogã inflável verde, azul, laranja e vermelho montado na beira de uma piscina',
    descricao: 'Tobogã inflável colorido que desce direto na piscina. Refresco e diversão no calor!',
    detalhes: ['Escada com apoios para subir', 'Descida que termina dentro da piscina', 'Laterais altas e acolchoadas'],
    idade: 'A partir de 4 anos',
  },
  {
    id: 'pula-pula-castelo',
    nome: 'Pula-Pula Castelo',
    categoria: 'Infláveis',
    imagem: 'imagens/Gemini_Generated_Image_hyvpp0hyvpp0hyvp.jpg',
    alt: 'Pula-pula inflável laranja em formato de castelo com escorregador',
    descricao: 'Castelo inflável com telas de proteção e escorregador na saída.',
    detalhes: ['Área de pulo ampla', 'Escorregador na saída', 'Telas de proteção em toda a volta'],
    idade: 'De 2 a 10 anos',
    destaque: true,
  },
  {
    id: 'casinha-inflavel',
    nome: 'Casinha Inflável',
    categoria: 'Infláveis',
    imagem: 'imagens/Gemini_Generated_Image_sxvbq2sxvbq2sxvb.jpg',
    alt: 'Pula-pula inflável vermelho, verde e branco com estrelas e escorregador',
    descricao: 'Pula-pula fechado com telas, ideal para os pequenos pularem à vontade.',
    detalhes: ['Tamanho ideal para quintais', 'Totalmente fechado com telas', 'Perfeito para os menores'],
    idade: 'De 2 a 8 anos',
  },
  {
    id: 'touro-mecanico',
    nome: 'Touro Mecânico',
    categoria: 'Infláveis',
    imagem: 'imagens/Gemini_Generated_Image_umk0c5umk0c5umk0.jpg',
    alt: 'Arena inflável verde com touro mecânico no centro',
    descricao: 'Arena inflável com touro mecânico. Diversão para crianças e adultos!',
    detalhes: ['Velocidade ajustável', 'Arena inflável para quedas macias', 'Operado pela nossa equipe'],
    idade: 'Crianças e adultos',
    destaque: true,
  },
  {
    id: 'rodeio-inflavel',
    nome: 'Rodeio Inflável',
    categoria: 'Infláveis',
    imagem: 'imagens/Gemini_Generated_Image_wd2urfwd2urfwd2u.jpg',
    alt: 'Brinquedo inflável colorido com um touro inflável no centro',
    descricao: 'Touro inflável para a criançada brincar de rodeio com segurança.',
    detalhes: ['Touro inflável macio', 'Laterais protegidas', 'Seguro para os pequenos'],
    idade: 'De 3 a 10 anos',
  },
  {
    id: 'guerra-de-cotonete',
    nome: 'Guerra de Cotonete',
    categoria: 'Infláveis',
    imagem: 'imagens/Gemini_Generated_Image_gx8cc0gx8cc0gx8c.jpeg',
    alt: 'Dois meninos brincando com bastões de espuma em cima de pedestais numa arena inflável colorida',
    descricao: 'Arena inflável com pedestais e cotonetes gigantes de espuma: quem cair primeiro perde! Muita risada garantida.',
    detalhes: ['Cotonetes gigantes de espuma macia', 'Piso inflável para quedas seguras', 'Bordas altas em toda a volta'],
    idade: 'A partir de 5 anos',
  },
  {
    id: 'futebol-de-sabao',
    nome: 'Futebol de Sabão',
    categoria: 'Infláveis',
    imagem: 'imagens/futebol-de-sabao.jpg',
    alt: 'Campo de futebol de sabão inflável vermelho, azul e laranja com gol de rede montado em um gramado',
    descricao: 'Campo inflável com gols para jogar futebol escorregando no sabão. Diversão e gargalhadas garantidas!',
    detalhes: ['Campo inflável com bordas altas', 'Gols com rede nas duas pontas', 'Diversão para crianças e adultos'],
    idade: 'Crianças e adultos',
  },
  {
    id: 'cama-elastica',
    nome: 'Cama Elástica',
    categoria: 'Brincadeiras',
    imagem: 'imagens/Gemini_Generated_Image_ja7l8uja7l8uja7l.jpg',
    alt: 'Cama elástica com rede de proteção colorida e escada',
    descricao: 'Com rede de proteção em toda a volta e escada para subir.',
    detalhes: ['Rede de proteção em toda a volta', 'Molas cobertas por proteção', 'Escada para subir'],
    idade: 'A partir de 3 anos',
    destaque: true,
  },
  {
    id: 'piscina-de-bolinhas',
    nome: 'Piscina de Bolinhas',
    categoria: 'Brincadeiras',
    imagem: 'imagens/Gemini_Generated_Image_6epm4y6epm4y6epm.jpg',
    alt: 'Piscina de bolinhas coloridas montada no quintal de uma festa',
    descricao: 'Cheia de bolinhas coloridas, a alegria dos menores.',
    detalhes: ['Bolinhas higienizadas', 'Cobertura colorida', 'Ideal para bebês e crianças pequenas'],
    idade: 'De 1 a 6 anos',
  },
  {
    id: 'kit-baby',
    nome: 'Kit Baby',
    categoria: 'Brincadeiras',
    imagem: 'imagens/Gemini_Generated_Image_au69r8au69r8au69.jpeg',
    alt: 'Crianças pequenas brincando em escorregador, gangorras e piscina de bolinhas com cobertura colorida',
    descricao: 'Piscina de bolinhas com cobertura, escorregador e gangorras: o cantinho perfeito para os pequenos.',
    detalhes: ['Piscina de bolinhas com rede e cobertura', 'Escorregador infantil', 'Gangorras de bichinhos'],
    idade: 'De 1 a 5 anos',
  },
  {
    id: 'tombo-legal',
    nome: 'Tombo Legal',
    categoria: 'Brincadeiras',
    imagem: 'imagens/Gemini_Generated_Image_pmbqfzpmbqfzpmbq.jpg',
    alt: 'Brinquedo Tombo Legal com escada e caixa cheia de bolinhas coloridas',
    descricao: 'Sobe a escada, senta na plataforma e... tombo nas bolinhas!',
    detalhes: ['Plataforma que vira nas bolinhas', 'Escada com corrimão', 'Risadas garantidas'],
    idade: 'De 3 a 10 anos',
  },
  {
    id: 'carrinho-de-pipoca',
    nome: 'Carrinho de Pipoca',
    categoria: 'Barraquinhas',
    imagem: 'imagens/Gemini_Generated_Image_absf9cabsf9cabsf.jpg',
    alt: 'Carrinho de pipoca listrado de vermelho e branco em uma festa',
    descricao: 'Pipoca quentinha feita na hora para os convidados.',
    detalhes: ['Carrinho decorado', 'Pipoca feita na hora', 'Combina com qualquer festa'],
    destaque: true,
  },
  {
    id: 'algodao-doce',
    nome: 'Algodão Doce',
    categoria: 'Barraquinhas',
    imagem: 'imagens/Gemini_Generated_Image_ydnzk8ydnzk8ydnz.jpg',
    alt: 'Carrinho de algodão doce azul com toldo listrado',
    descricao: 'Máquina de algodão doce com carrinho decorado.',
    detalhes: ['Carrinho com toldo listrado', 'Algodão doce feito na hora', 'Sucesso com crianças e adultos'],
  },
];

export function buscarBrinquedo(id: string | null): Brinquedo | undefined {
  return BRINQUEDOS.find((b) => b.id === id);
}
