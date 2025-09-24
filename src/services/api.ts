import { Dish } from '../types';

const API_BASE_URL = 'http://10.0.2.2:8000'; // Android Emulator

export const api = {
  async getAllDishes(): Promise<Dish[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/pratos`);
      if (!response.ok) throw new Error(`Erro: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("Erro ao buscar pratos:", error);
      throw error;
    }
  },

  async getDishById(prato_id: string): Promise<Dish> {
    try {
      const response = await fetch(`${API_BASE_URL}/pratos/${prato_id}`);
      if (!response.ok) throw new Error(`Erro: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("Erro ao buscar prato:", error);
      throw error;
    }
  }
};
