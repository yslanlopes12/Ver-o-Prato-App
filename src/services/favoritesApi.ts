import Constants from "expo-constants";

const API_BASE_URL =
  Constants.expoConfig?.extra?.EXPO_BASE_URL ??
  Constants.manifest?.extra?.EXPO_BASE_URL ??
  "http://127.0.0.1:8000";

if (!API_BASE_URL) {
  console.warn("⚠ EXPO_BASE_URL não encontrada. Usando fallback.");
}

export const favoritesApi = {
  async getUserFavorites(userId: string) {
    const res = await fetch(`${API_BASE_URL}/favoritos/usuario/${userId}`);

    if (!res.ok) {
      console.error("Erro ao buscar favoritos:", await res.text());
      throw new Error("Erro ao buscar favoritos");
    }

    return res.json();
  },

  async addFavorite(userId: string, pratoId: number) {
    const res = await fetch(`${API_BASE_URL}/favoritos/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        usuario_id: userId,
        prato_id: pratoId,
      }),
    });

    if (!res.ok) {
      console.error("Erro ao favoritar:", await res.text());
      throw new Error("Erro ao favoritar prato");
    }

    return res.json();
  },

  async removeFavorite(userId: string, pratoId: number) {
    const res = await fetch(
      `${API_BASE_URL}/favoritos/usuario/${userId}/prato/${pratoId}`,
      { method: "DELETE" }
    );

    if (!res.ok) {
      console.error("Erro ao remover favorito:", await res.text());
      throw new Error("Erro ao remover favorito");
    }

    return true;
  },
};
