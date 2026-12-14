import brigadeiroFoto from './assets/antony/doces/doce1.jpg';
import beijinhoFoto from './assets/antony/doces/doce2.jpg';
import kitkatFoto from './assets/antony/doces/doce3.jpg';
import cucaChandelleFoto from './assets/antony/cucas/cuca1.jpg';
import trufaFoto from './assets/antony/cucas/cuca2.jpg';
import KinderFoto from './assets/antony/cucas/cuca3.jpg';
import pudimFoto from './assets/antony/sobremesas/pudim.jpg';
import quindaoFoto from './assets/antony/sobremesas/quindao.jpg';
import boloKitKatFoto from './assets/antony/sobremesas/boloKitkat.jpg';
import torta1Foto from './assets/antony/tortas-especiais/tortas1.jpg';
import torta2Foto from './assets/antony/tortas-especiais/tortas2.jpg';
import torta3Foto from './assets/antony/tortas-especiais/tortas3.jpg';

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
  { nome: 'Brigadeiro', categoria: 'doces', descricao: '', preco: 1.25, foto: brigadeiroFoto },
  { nome: 'Beijinho', categoria: 'doces', descricao: '', preco: 1.25, foto: beijinhoFoto },
  { nome: 'Brigadeiro Kit Kat', categoria: 'doces', descricao: '', preco: 1.85, foto: kitkatFoto },

  // ---------- Cucas ----------
  { nome: 'Chandelle', categoria: 'cucas', descricao: 'Creme Chandelle e streusel', preco: 15, foto: cucaChandelleFoto },
  { nome: 'Trufada Preta', categoria: 'cucas', descricao: 'Creme de leite condensado, ganache de chocolate ao leite, morangos picados e raspas de chocolate ao leite', preco: 20, foto: trufaFoto },
  { nome: 'Kinder', categoria: 'cucas', descricao: 'Ganache de avelã, creme belga, avelã, raspas de chocolate e chocolate Kinder', preco: 20, foto: KinderFoto },


  {
    nome: 'Pudim',
    categoria: 'sobremesas',
    descricao: '',
    preco: null,
    tamanhos: [
      { nome: 'Média', preco: 70.0 },
      { nome: 'Grande', preco: 80.0 },
    ],
    foto: pudimFoto,
  },
  {
    nome: 'Quindão',
    categoria: 'sobremesas',
    descricao: 'Massa de coco com gema e açúcar, assada até ficar firme e dourada.', // INVENTADA: confirmar
    preco: 18.99,
    foto: quindaoFoto,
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
    foto: torta1Foto ,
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
    foto: torta2Foto ,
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
    foto: torta3Foto ,
  },

  {
    nome: 'Bolo de camadas com Kit Kat',
    categoria: 'sobremesas',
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
    foto: boloKitKatFoto,
  },
];