// Os momentos da "Nossa História", do mais antigo para o mais novo.
// Troque os anos, as fotos e os textos pelos reais.
import fotoInicio from './assestsManuel/Group 8.png';
import fotoPrimeiraEncomenda from './assestsManuel/image 8.png';
import fotoLoja from './assestsManuel/image 9.png';
import fotoAtual from './assestsManuel/assinaturas.avif';

export interface Momento {
    ano: number;
    foto: string;
    texto: string;
}

export const MOMENTOS: Momento[] = [
    {
        ano: 2018,
        foto: fotoInicio,
        texto: 'Sweet & Soul começou como um projeto de renda extra. Mal imaginávamos no que se tornaria!'
    },
    {
        ano: 2020,
        foto: fotoPrimeiraEncomenda,
        texto: 'Nossa primeira grande encomenda!'
    },
    {
        ano: 2023,
        foto: fotoLoja,
        texto: 'Abrimos um espaço próprio. Foi realizado!'
    },
    {
        ano: 2026,
        foto: fotoAtual,
        texto: 'Essa parte ainda não foi escrita, mas te convidamos a fazer parte!'
    }
];
