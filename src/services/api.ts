// src/services/api.ts

import { Dish, FavoritoOut, User } from "../types";

export const API_BASE_URL = "http://192.168.0.160:8000";

export const api = {
  async getAllDishes(): Promise<Dish[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/pratos/`);
      if (!response.ok) {
        throw new Error(`Erro na rede: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Erro ao buscar todos os pratos:", error);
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

export const apiAuthLogin = async (email: string, senha: string): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha }),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(errorData.detail || "Não foi possível entrar.");
  }
  return response.json();
};

export const apiAuthRegister = async (nome: string, email: string, senha: string): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, senha }),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(errorData.detail || "Não foi possível cadastrar.");
  }
  return response.json();
};

export const apiUpdateUser = async (userId: string, data: { nome?: string; email?: string }): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}/usuarios/${userId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(errorData.detail || "Não foi possível atualizar o perfil.");
  }
  return response.json();
};

export const apiChangePassword = async (
  userId: string,
  senha_atual: string,
  nova_senha: string
): Promise<User> => {
  const response = await fetch(`${API_BASE_URL}/usuarios/${userId}/senha`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ senha_atual, nova_senha }),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(errorData.detail || "Não foi possível alterar a senha.");
  }
  return response.json();
};

export const favoritesApi = {
  getUserFavorites: async (userId: string): Promise<FavoritoOut[]> => {
    const response = await fetch(`${API_BASE_URL}/favoritos/usuario/${userId}`);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: response.statusText }));
      throw new Error(`Falha ao buscar favoritos. Status: ${response.status}. Mensagem: ${errorData.detail}`);
    }

    return response.json();
  },

  addFavorite: async (userId: string, pratoId: string) => {
    const response = await fetch(`${API_BASE_URL}/favoritos/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario_id: userId, prato_id: pratoId }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: response.statusText }));
      throw new Error(`Falha ao adicionar favorito. Status: ${response.status}. Mensagem: ${errorData.detail}`);
    }

    return response.json();
  },

  removeFavorite: async (userId: string, pratoId: string) => {
    const response = await fetch(`${API_BASE_URL}/favoritos/usuario/${userId}/prato/${pratoId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: response.statusText }));
      throw new Error(`Falha ao remover favorito. Status: ${response.status}. Mensagem: ${errorData.detail}`);
    }

    return response.json();
  },
};

// Votos
export const votesApi = {
  vote: async (userId: string, pratoId: string, rating: number) => {
    const response = await fetch(`${API_BASE_URL}/votos/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario_id: userId, prato_id: pratoId, rating }),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: response.statusText }));
      throw new Error(errorData.detail || "Não foi possível registrar voto.");
    }
    return response.json();
  },
  getUserVote: async (userId: string, pratoId: string) => {
    const response = await fetch(`${API_BASE_URL}/votos/${userId}/${pratoId}`);
    if (!response.ok) {
      return null;
    }
    return response.json();
  },
};

// Histórico de fotos
export const historyApi = {
  addPhoto: async (userId: string, fotoUrl: string, pratoId?: string) => {
    const response = await fetch(`${API_BASE_URL}/historico-fotos/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ usuario_id: userId, prato_id: pratoId ?? null, foto_url: fotoUrl }),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: response.statusText }));
      throw new Error(errorData.detail || "Não foi possível salvar histórico.");
    }
    return response.json();
  },
  getUserPhotos: async (userId: string) => {
    const response = await fetch(`${API_BASE_URL}/historico-fotos/usuario/${userId}`);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: response.statusText }));
      throw new Error(errorData.detail || "Não foi possível carregar histórico.");
    }
    return response.json();
  },
};
