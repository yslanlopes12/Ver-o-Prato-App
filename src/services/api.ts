// services/api.ts
import { Dish, FavoritoOut, RegisterData, User } from '../types';

// URL da API - SIMPLIFICADO
const API_BASE_URL = "http://localhost:8000";

// Função de tratamento de erro simplificada
async function handleResponseError(response: Response) {
  if (!response.ok) {
    const text = await response.text();
    console.error('Erro da API:', response.status, text);
    throw new Error(`Erro ${response.status}: ${text.substring(0, 100)}`);
  }
}

// API de Pratos
export const dishesApi = {
  getAllDishes: async (): Promise<Dish[]> => {
    const response = await fetch(`${API_BASE_URL}/pratos/`);
    await handleResponseError(response);
    const data = await response.json();
    console.log('Pratos recebidos:', data.length);
    return data;
  },

  getDishById: async (prato_id: number): Promise<Dish | null> => {
    try {
      const response = await fetch(`${API_BASE_URL}/pratos/${prato_id}`);
      await handleResponseError(response);
      return await response.json();
    } catch (error) {
      console.error('Erro ao buscar prato:', error);
      return null;
    }
  },

  getDishesByIds: async (ids: number[]): Promise<Dish[]> => {
    if (ids.length === 0) return [];
    const promises = ids.map(id => dishesApi.getDishById(id));
    const results = await Promise.all(promises);
    return results.filter(dish => dish !== null) as Dish[];
  },
};

// API de Favoritos
export const favoritesApi = {
  getUserFavorites: async (userId: string): Promise<FavoritoOut[]> => {
    const response = await fetch(`${API_BASE_URL}/favoritos/usuario/${userId}`);
    await handleResponseError(response);
    return await response.json();
  },

  addFavorite: async (userId: string, dishId: number): Promise<FavoritoOut> => {
    const response = await fetch(`${API_BASE_URL}/favoritos/`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        usuario_id: userId,
        prato_id: dishId,
      }),
    });
    await handleResponseError(response);
    return await response.json();
  },

  removeFavorite: async (userId: string, dishId: number): Promise<{ message: string }> => {
    const response = await fetch(
      `${API_BASE_URL}/favoritos/usuario/${userId}/prato/${dishId}`,
      {
        method: 'DELETE',
      }
    );
    await handleResponseError(response);
    return await response.json();
  },
};

// API de Autenticação
export const authApi = {
  login: async (email: string, password: string): Promise<{ access_token: string; user: User }> => {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    const response = await fetch(`${API_BASE_URL}/usuarios/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData.toString(),
    });
    await handleResponseError(response);
    return await response.json();
  },

  register: async (userData: RegisterData): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/usuarios/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    await handleResponseError(response);
    return await response.json();
  },

  getMyProfile: async (token: string): Promise<User> => {
    const response = await fetch(`${API_BASE_URL}/usuarios/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    await handleResponseError(response);
    return await response.json();
  },

  deleteProfile: async (userId: string, token: string): Promise<{ message: string }> => {
    const response = await fetch(`${API_BASE_URL}/usuarios/${userId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await handleResponseError(response);
    return await response.json();
  },
};