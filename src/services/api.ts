import { Dish, FavoritoOut, User } from '../types';

// --- CONFIGURAÇÃO DA API ---
// Lembre-se de usar o IP da sua máquina na rede local, com a porta :8000
const API_BASE_URL = 'http://192.168.0.116:8000'; // Exemplo, substitua pelo seu IP

/**
 * Função auxiliar que lida com erros de resposta da API de forma padronizada.
 * Se a resposta não for "ok" (status 2xx), ela lê o erro do backend e o lança.
 */
async function handleResponseError(response: Response) {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(
      `Erro na API. Status: ${response.status}. Mensagem: ${errorData.detail || 'Não foi possível obter detalhes do erro.'}`
    );
  }
}

// ===================================================================
// API DE PRATOS
// ===================================================================
export const dishesApi = {
  /**
   * GET /pratos/ - Busca todos os pratos.
   */
  async getAllDishes(): Promise<Dish[]> {
    const response = await fetch(`${API_BASE_URL}/pratos/`);
    await handleResponseError(response);
    return response.json();
  },

  /**
   * GET /pratos/{prato_id} - Busca um prato específico pelo ID.
   */
  async getDishById(prato_id: string): Promise<Dish | null> {
    try {
      const response = await fetch(`${API_BASE_URL}/pratos/${prato_id}`);
      await handleResponseError(response);
      return response.json();
    } catch (error) {
      console.error(`Erro ao buscar prato com id ${prato_id}:`, error);
      return null; // Retorna nulo se o prato não for encontrado ou der erro
    }
  },
};

// ===================================================================
// API DE FAVORITOS
// ===================================================================
export const favoritesApi = {
  /**
   * GET /favoritos/usuario/{usuario_id} - Busca os favoritos de um usuário.
   */
  async getUserFavorites(userId: string): Promise<FavoritoOut[]> {
    const response = await fetch(`${API_BASE_URL}/favoritos/usuario/${userId}`);
    await handleResponseError(response);
    return response.json();
  },

  /**
   * POST /favoritos/ - Adiciona um prato aos favoritos.
   */
  async addFavorite(userId: string, dishId: string): Promise<FavoritoOut> {
    const response = await fetch(`${API_BASE_URL}/favoritos/?usuario_id=${userId}&prato_id=${dishId}`, {
      method: 'POST',
    });
    await handleResponseError(response);
    return response.json();
  },

  /**
   * DELETE /favoritos/usuario/{usuario_id}/prato/{prato_id} - Remove um prato dos favoritos.
   */
  async removeFavorite(userId: string, dishId: string): Promise<{ message: string }> {
    const response = await fetch(`${API_BASE_URL}/favoritos/usuario/${userId}/prato/${dishId}`, {
      method: 'DELETE',
    });
    await handleResponseError(response);
    return response.json();
  },
};

// ===================================================================
// API DE AUTENTICAÇÃO E USUÁRIOS
// ===================================================================
export const authApi = {
  /**
   * POST /usuarios/token (Login) - Autentica o usuário e retorna um token de acesso.
   */
  async login(email: string, password: string): Promise<{ access_token: string; user: User }> {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    const response = await fetch(`${API_BASE_URL}/usuarios/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData.toString(),
    });
    await handleResponseError(response);
    return response.json();
  },

  /**
   * POST /usuarios/ (Cadastro) - Cria um novo usuário.
   */
  async register(userData: Omit<User, 'id'>): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/usuarios/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    await handleResponseError(response);
    return response.json();
  },
  
  async getMyProfile(token: string): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/usuarios/me`, {
        headers: { 
            'Authorization': `Bearer ${token}` 
        }
    });
    await handleResponseError(response);
    return response.json();
  },

  /**
   * DELETE /usuarios/{usuario_id} (Requer token de autenticação) - Exclui a conta do usuário.
   */
  async deleteProfile(userId: string, token: string): Promise<{ message: string }> {
    const response = await fetch(`${API_BASE_URL}/usuarios/${userId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    await handleResponseError(response);
    return response.json();
  }
};
