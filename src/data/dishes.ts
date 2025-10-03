import { Dish } from '../types';

export const dishes: Dish[] = [
  {
    id: '1',
    nome: 'Tacacá',
    receita: 'O Tacacá é uma tradicional sopa amazônica feita com tucupi, goma de tapioca, camarão seco e jambu.',
    imagem_caminho: require('../../assets/images/tacaca.jpeg'), // imagem vinculada
    rating: 5, 
  },

  {
    id: '2',
    nome: 'Vatapá',
    receita: 'O Vatapá é uma tradicional sopa amazônica feita com tucupi, camafão seco e jambu.',
    imagem_caminho: require('../../assets/images/vatapa.jpeg'), // outra imagem
    rating: 4.5,
  },

  {
    id: '3',
    nome: 'Maniçoba',
    receita: 'A maniçoba é um prato típico da região norte do Brasil, principalmente, do estado do Pará.',
    imagem_caminho: require('../../assets/images/manicoba.jpeg'),
    rating: 4.7,
  },

  {
    id: '4',
    nome: 'Açai',
    receita: 'O açai é um fruto considerado um superalimento, conhecido por seus benefícios à saúde.',
    imagem_caminho: require('../../assets/images/acai.jpeg'),
    rating: 4.6,
  },
];
   