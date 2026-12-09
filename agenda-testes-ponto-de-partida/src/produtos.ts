export type Categoria = 'doces' | 'cucas' | 'sobremesas' | 'tortas-especiais';

export interface Tamanho {
  nome: string;
  fatias?: number;
  preco: number;
}

export interface Produto {
  nome: string;
  categoria: Categoria;
  descricao: string;
  preco: number | null;
  tamanhos?: Tamanho[];
  observacao?: string;
  foto: string;
}

export const produtos: Produto[] = [
  // ---------- Doces ----------
  { nome: 'Brigadeiro', categoria: 'doces', descricao: '', preco: 1.25, foto: '/imagens/doces/brigadeiro.png' },
  { nome: 'Beijinho', categoria: 'doces', descricao: '', preco: 1.25, foto: '/imagens/doces/beijinho.png' },
  { nome: 'Brigadeiro Kit Kat', categoria: 'doces', descricao: '', preco: 1.85, foto: '/imagens/doces/brigadeiro-kit-kat.png' },

  // ---------- Cucas ----------
  { nome: 'Chandelle', categoria: 'cucas', descricao: 'Creme Chandelle e streusel', preco: null, foto: '/imagens/cucas/chandelle.png' },
  { nome: 'Trufada Preta', categoria: 'cucas', descricao: 'Creme de leite condensado, ganache de chocolate ao leite, morangos picados e raspas de chocolate ao leite', preco: null, foto: '/imagens/cucas/trufada-preta.png' },
  { nome: 'Kinder', categoria: 'cucas', descricao: 'Ganache de avelã, creme belga, avelã, raspas de chocolate e chocolate Kinder', preco: null, foto: '/imagens/cucas/kinder.png' },


  {
    nome: 'Pudim',
    categoria: 'sobremesas',
    descricao: '',
    preco: null,
    tamanhos: [
      { nome: 'Média', preco: 70.0 },
      { nome: 'Grande', preco: 80.0 },
    ],
    foto: '/imagens/sobremesas/pudim.png',
  },
  {
    nome: 'Quindão',
    categoria: 'sobremesas',
    descricao: 'Massa de coco com gema e açúcar, assada até ficar firme e dourada.', // INVENTADA: confirmar
    preco: null,
    foto: '/imagens/sobremesas/quindao.png',
  },



  {
    nome: 'Torta Especial 1',
    categoria: 'tortas-especiais',
    descricao: '',
    preco: null,
    tamanhos: [
      { nome: 'Redonda pequena', fatias: 15, preco: 140.0 },
      { nome: 'Redonda média', fatias: 25, preco: 170.0 },
      { nome: 'Redonda grande', fatias: 30, preco: 185.0 },
      { nome: 'Quadrada média', fatias: 40, preco: 260.0 },
      { nome: 'Quadrada grande', fatias: 50, preco: 295.0 },
    ],
    observacao: 'Com 2 sabores, apenas nas versões de 40 ou 50 fatias. Acréscimo de R$ 10,00.',
    foto: '/imagens/tortas-especiais/torta-especial-1.png',
  },
  {
    nome: 'Torta Especial 2',
    categoria: 'tortas-especiais',
    descricao: '',
    preco: null,
    tamanhos: [
      { nome: 'Redonda pequena', fatias: 15, preco: 140.0 },
      { nome: 'Redonda média', fatias: 25, preco: 170.0 },
      { nome: 'Redonda grande', fatias: 30, preco: 185.0 },
      { nome: 'Quadrada média', fatias: 40, preco: 260.0 },
      { nome: 'Quadrada grande', fatias: 50, preco: 295.0 },
    ],
    observacao: 'Com 2 sabores, apenas nas versões de 40 ou 50 fatias. Acréscimo de R$ 10,00.',
    foto: '/imagens/tortas-especiais/torta-especial-2.png',
  },
  {
    nome: 'Torta Especial 3',
    categoria: 'tortas-especiais',
    descricao: '',
    preco: null,
    tamanhos: [
      { nome: 'Redonda pequena', fatias: 15, preco: 140.0 },
      { nome: 'Redonda média', fatias: 25, preco: 170.0 },
      { nome: 'Redonda grande', fatias: 30, preco: 185.0 },
      { nome: 'Quadrada média', fatias: 40, preco: 260.0 },
      { nome: 'Quadrada grande', fatias: 50, preco: 295.0 },
    ],
    observacao: 'Com 2 sabores, apenas nas versões de 40 ou 50 fatias. Acréscimo de R$ 10,00.',
    foto: '/imagens/tortas-especiais/torta-especial-3.png',
  },

  {
    nome: 'Bolo de camadas com Kit Kat',
    categoria: 'cucas',
    descricao: 'Camadas de chocolate, recheio de brigadeiro com creme de leite condensado e cobertura de Kit Kat.',
    preco: null,
    tamanhos: [
      { nome: 'Redonda mini', fatias: 10, preco: 125.0 },
      { nome: 'Redonda pequena', fatias: 17, preco: 150.0 },
      { nome: 'Redonda média', fatias: 25, preco: 185.0 },
      { nome: 'Redonda grande', fatias: 30, preco: 225.0 },
      { nome: 'Quadrada média', fatias: 40, preco: 310.0 },
      { nome: 'Quadrada grande', fatias: 50, preco: 350.0 },
    ],
    foto: '/imagens/cucas/bolo-de-camadas-com-kit-kat.png',
  },
];