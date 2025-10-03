// src/services/api.ts

import { Dish, FavoritoOut } from './../types';

const API_BASE_URL = 'http://10.174.217.211:8000';

export const api = {

  async getAllDishes(): Promise<Dish[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/pratos/`);
      if (!response.ok) {
        throw new Error(`Erro na rede: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar todos os pratos:', error);
      throw error; 
    }
  },


  async getDishById(prato_id: string): Promise<Dish> {
    try {
      const response = await fetch(`${API_BASE_URL}/pratos/${prato_id}`);
      if (!response.ok) {
        throw new Error(`Erro ao buscar prato: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error(`Erro ao buscar prato com id ${prato_id}:`, error);
      throw error;
    }
  },
};
export const favoritesApi = {
  getUserFavorites: async (userId: string): Promise<FavoritoOut[]> => {
    const response = await fetch(`${API_BASE_URL}/favoritos/usuario/${userId}`);
    
    // --- MUDANÇA IMPORTANTE AQUI ---
    if (!response.ok) {
      // Tenta ler a mensagem de erro que o FastAPI enviou no corpo da resposta
      const errorData = await response.json().catch(() => ({ detail: response.statusText }));
      // Lança um erro muito mais detalhado
      throw new Error(
        `Falha ao buscar favoritos. Status: ${response.status}. Mensagem: ${errorData.detail}`
      );
    }
    // --- FIM DA MUDANÇA ---

    return response.json();
  },
  // Faça o mesmo para as outras funções (addFavorite, removeFavorite) se quiser
};
