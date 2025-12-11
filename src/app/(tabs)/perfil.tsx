import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DishCard from "../../components/DishCard";
import { useFocusEffect } from "expo-router";
import { useAuth } from "../../contexts/AuthContext";
import { useFavorites } from "../../contexts/FavoritesContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { api, historyApi } from "../../services/api";
import { Dish } from "../../types";

export default function PerfilScreen() {
  const { user, loading, updateProfile, changePassword } = useAuth();
  const { lang, setLang } = useLanguage();
  const { favoriteDishIds } = useFavorites();
  const [favorites, setFavorites] = useState<Dish[]>([]);
  const [photoHistory, setPhotoHistory] = useState<string[]>([]);
  const [nome, setNome] = useState(user?.nome || "");
  const [email, setEmail] = useState(user?.email || "");
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [editMode, setEditMode] = useState(false);

  const tituloPerfil = useMemo(() => (lang === "pt" ? "Perfil" : "Profile"), [lang]);
  const labelNome = useMemo(() => (lang === "pt" ? "Nome" : "Name"), [lang]);
  const labelEmail = useMemo(() => (lang === "pt" ? "E-mail" : "Email"), [lang]);
  const labelSenhaAtual = useMemo(() => (lang === "pt" ? "Senha atual" : "Current password"), [lang]);
  const labelNovaSenha = useMemo(() => (lang === "pt" ? "Nova senha" : "New password"), [lang]);
  const labelSalvar = useMemo(() => (lang === "pt" ? "Salvar" : "Save"), [lang]);
  const labelSalvarSenha = useMemo(() => (lang === "pt" ? "Atualizar senha" : "Update password"), [lang]);
  const labelFavoritos = useMemo(() => (lang === "pt" ? "Favoritos" : "Favorites"), [lang]);
  const labelHistorico = useMemo(() => (lang === "pt" ? "Histórico de fotos" : "Photo history"), [lang]);
  const labelEditar = useMemo(() => (lang === "pt" ? "Modo edição" : "Edit mode"), [lang]);
  const labelSairEdicao = useMemo(() => (lang === "pt" ? "Modo leitura" : "View mode"), [lang]);

  const handleSalvarPerfil = async () => {
    await updateProfile(nome, email);
  };

  const handleSalvarSenha = async () => {
    await changePassword(senhaAtual, novaSenha);
    setSenhaAtual("");
    setNovaSenha("");
  };

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        if (favoriteDishIds.length === 0) {
          setFavorites([]);
          return;
        }
        const dishes = await Promise.all(favoriteDishIds.map((id) => api.getDishById(id)));
        setFavorites(dishes.filter(Boolean) as Dish[]);
      } catch (e) {
        console.error("Falha ao carregar favoritos", e);
      }
    };
    fetchFavorites();
  }, [favoriteDishIds]);

  useFocusEffect(
    React.useCallback(() => {
      const fetchHistory = async () => {
        if (!user?.id) {
          setPhotoHistory([]);
          return;
        }
        try {
          const resp = await historyApi.getUserPhotos(user.id);
          const urls = resp.map((h: { foto_url: string }) => h.foto_url);
          setPhotoHistory(urls);
        } catch (e) {
          console.error("Falha ao carregar histórico", e);
        }
      };
      fetchHistory();
    }, [user?.id])
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <ScrollView className="flex-1">
        {/* Triângulos decorativos monocromáticos */}
        <View className="absolute top-0 left-0 w-0 h-0 border-l-[240px] border-l-[#520404] border-b-[180px] border-b-transparent" />
        <View className="absolute top-6 right-0 w-0 h-0 border-r-[160px] border-r-[#7a1f1f] border-b-[140px] border-b-transparent opacity-80" />
        <View className="absolute bottom-0 right-0 w-0 h-0 border-r-[240px] border-r-[#a73535] border-t-[220px] border-t-transparent opacity-70" />

        <View className="flex-1 px-6 py-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-3xl font-bold text-[#520404]">{tituloPerfil}</Text>
            <TouchableOpacity
              onPress={() => setEditMode((prev) => !prev)}
              className="bg-[#520404] px-4 py-2 rounded-xl shadow-md"
            >
              <Text className="text-white font-bold">{editMode ? labelSairEdicao : labelEditar}</Text>
            </TouchableOpacity>
          </View>

          {!editMode && (
            <View className="space-y-4 mb-6">
              <View className="bg-white rounded-2xl p-4 shadow-md">
                <Text className="text-gray-700 text-lg font-semibold mb-2">{nome || "Usuário"}</Text>
                <Text className="text-gray-600">{email}</Text>
              </View>

              <View className="bg-white rounded-2xl p-4 shadow-md">
                <Text className="text-lg font-semibold text-gray-800 mb-2">{labelFavoritos}</Text>
                {favorites.length === 0 ? (
                  <Text className="text-gray-500">{lang === "pt" ? "Nenhum favorito" : "No favorites"}</Text>
                ) : (
                  <FlatList
                    data={favorites}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                      <View className="mb-3">
                        <DishCard dish={item} />
                      </View>
                    )}
                    scrollEnabled={false}
                  />
                )}
              </View>

              <View className="bg-white rounded-2xl p-4 shadow-md">
                <Text className="text-lg font-semibold text-gray-800 mb-2">{labelHistorico}</Text>
                {photoHistory.length === 0 ? (
                  <Text className="text-gray-500">{lang === "pt" ? "Sem fotos ainda" : "No photos yet"}</Text>
                ) : (
                  <FlatList
                    data={photoHistory}
                    keyExtractor={(item, idx) => `${item}-${idx}`}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }) => (
                      <Image source={{ uri: item }} className="w-32 h-32 mr-3 rounded-xl" />
                    )}
                  />
                )}
              </View>
            </View>
          )}

          {editMode && (
            <>
              <View className="bg-white rounded-2xl p-4 shadow-md mb-6">
                <Text className="text-gray-700 mb-2">{labelNome}</Text>
                <TextInput
                  className="bg-gray-50 rounded-xl px-4 py-3 mb-4 border border-gray-200"
                  value={nome}
                  onChangeText={setNome}
                  placeholder={labelNome}
                />

                <Text className="text-gray-700 mb-2">{labelEmail}</Text>
                <TextInput
                  className="bg-gray-50 rounded-xl px-4 py-3 mb-4 border border-gray-200"
                  value={email}
                  onChangeText={setEmail}
                  placeholder={labelEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />

                <TouchableOpacity
                  disabled={loading}
                  onPress={handleSalvarPerfil}
                  className="bg-[#520404] rounded-xl py-4 items-center mt-2 shadow-md"
                >
                  {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-bold text-lg">{labelSalvar}</Text>}
                </TouchableOpacity>
              </View>

              <View className="bg-white rounded-2xl p-4 shadow-md mb-6">
                <Text className="text-gray-700 mb-2">{labelSenhaAtual}</Text>
                <TextInput
                  className="bg-gray-50 rounded-xl px-4 py-3 mb-4 border border-gray-200"
                  value={senhaAtual}
                  onChangeText={setSenhaAtual}
                  placeholder="••••••••"
                  secureTextEntry
                />

                <Text className="text-gray-700 mb-2">{labelNovaSenha}</Text>
                <TextInput
                  className="bg-gray-50 rounded-xl px-4 py-3 mb-4 border border-gray-200"
                  value={novaSenha}
                  onChangeText={setNovaSenha}
                  placeholder="••••••••"
                  secureTextEntry
                />

                <TouchableOpacity
                  disabled={loading}
                  onPress={handleSalvarSenha}
                  className="bg-[#7a1f1f] rounded-xl py-4 items-center shadow-md"
                >
                  {loading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text className="text-white font-bold text-lg">{labelSalvarSenha}</Text>
                  )}
                </TouchableOpacity>
              </View>
            </>
          )}

          <View className="bg-white rounded-2xl p-4 shadow-md">
            <Text className="text-gray-700 mb-3">Idioma / Language</Text>
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => setLang("pt")}
                className={`flex-1 py-3 rounded-xl mr-2 items-center ${lang === "pt" ? "bg-[#520404]" : "bg-gray-100"}`}
              >
                <Text className={`font-bold ${lang === "pt" ? "text-white" : "text-gray-700"}`}>Português</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setLang("en")}
                className={`flex-1 py-3 rounded-xl items-center ${lang === "en" ? "bg-[#520404]" : "bg-gray-100"}`}
              >
                <Text className={`font-bold ${lang === "en" ? "text-white" : "text-gray-700"}`}>English</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
