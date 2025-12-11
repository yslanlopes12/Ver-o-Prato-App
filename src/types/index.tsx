// types.ts
export type Dish = {
  id: number;  // Mantenha como number para consistência
  nome: string;
  origem: string;
  ingredientes: string;
  receita_url: string;
  valor_cultural: string;
  info_nutricional: string;
  imagem_url: string;
  descricao: string;
};

// Para favoritos - ajuste o tipo do prato_id para number
export type FavoritoOut = {
  id: string;
  usuario_id: string;
  prato_id: number; // Alterado para number para compatibilidade
};

export type User = {
  id: string;
  nome: string;
  email: string;
};

export type RegisterData = {
  nome: string;
  email: string;
  senha: string;
};

// Para a tela de câmera/resultados
export type Prediction = {
  tag: string;
  probability_percent: number;
};

export type ResultScreenParams = {
  photoUri: string;
  predictions: string; // JSON string
};