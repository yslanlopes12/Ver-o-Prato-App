export interface Dish {
  id: number;
  nome: string;
  origem: string;
  ingredientes: string;
  receita_url: string;
  valor_cultural: string;
  info_nutricional: string;
  imagem_url: string;
  descricao: string;
}
// types.ts

// Tipo para as predições retornadas pela sua API
export type Prediction = {
  tag: string;
  probability_percent: number;
};

// Parâmetros que a tela de resultado espera receber
export type ResultScreenParams = {
  photoUri: string;
  predictions: string; // Enviamos como string JSON
};

export type FavoritoOut = {
  id: string;
  usuario_id: string;
  prato_id: string;
};

export type User = {
  email: string;
  password: string;
};
