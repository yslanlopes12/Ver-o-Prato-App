import { Dish } from './../types';

const API_BASE_URL = 'http://127.0.0.1:8000/';

export const api = {
  async getDishById(prato_id: string): Promise<Dish> {
    try {
      const response = await fetch(`${API_BASE_URL}/pratos/${prato_id}`);
      
      if (!response.ok) {
        throw new Error(`Erro: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar prato:', error);
      throw error;
    }
  },
};