import { Ionicons } from "@expo/vector-icons";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImageManipulator from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { API_BASE_URL, historyApi } from "../../../services/api";
import { Prediction } from "../../../types";
import { useAuth } from "../../../contexts/AuthContext";
import { useLanguage } from "../../../contexts/LanguageContext";

const API_URL = `${API_BASE_URL}/vision/predict`;

export default function CameraScreen() {
  const router = useRouter();
  const { addPhotoToHistory, user } = useAuth();
  const { lang } = useLanguage();
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [galleryPermission, requestGalleryPermission] = ImagePicker.useMediaLibraryPermissions();
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const cameraRef = useRef<CameraView | null>(null);

  useEffect(() => {
    if (!cameraPermission?.granted) {
      requestCameraPermission();
    }
    if (!galleryPermission?.granted) {
      requestGalleryPermission();
    }
  }, [cameraPermission, galleryPermission]);

  const processAndUploadImage = async (uri: string) => {
    setIsProcessing(true);
    try {
      const manipulatedImage = await ImageManipulator.manipulateAsync(
        uri,
        [{ resize: { width: 800 } }],
        { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
      );

      const formData = new FormData();
      formData.append("file", {
        uri: manipulatedImage.uri,
        name: "photo.jpg",
        type: "image/jpeg",
      } as any);

      const response = await fetch(API_URL, { method: "POST", body: formData });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: response.statusText }));
        throw new Error(errorData.detail || "Erro ao classificar a imagem");
      }

      const result: { predictions: Prediction[] } = await response.json();

      if (user?.id) {
        // salva em memória (contexto) e no backend
        addPhotoToHistory(uri);
        try {
          await historyApi.addPhoto(user.id, manipulatedImage.uri);
        } catch (e) {
          console.error("Falha ao salvar histórico", e);
        }
      }
      router.push({
        pathname: `/(screens)/cameraScreen/result`,
        params: { photoUri: uri, predictions: JSON.stringify(result.predictions) },
      });
    } catch (error: any) {
      console.error(error);
      // Ainda navega para a tela de resultado com lista vazia para não travar o fluxo
      router.push({
        pathname: `/(screens)/cameraScreen/result`,
        params: { photoUri: uri, predictions: JSON.stringify([]) },
      });
      Alert.alert(lang === "en" ? "Error" : "Erro", `${lang === "en" ? "Could not process image" : "Não foi possível processar a imagem"}: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const takePicture = async () => {
    if (isProcessing || !cameraRef.current) return;
    const photo = await cameraRef.current.takePictureAsync();
    if (photo) {
      await processAndUploadImage(photo.uri);
    }
  };

  const selectFromGallery = async () => {
    if (isProcessing) return;

    if (!galleryPermission?.granted) {
      const { status } = await requestGalleryPermission();
      if (status !== "granted") {
        Alert.alert("Permissão necessária", "Você precisa permitir o acesso à galeria.");
        return;
      }
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      await processAndUploadImage(result.assets[0].uri);
    }
  };

  if (!cameraPermission) {
    return <View className="flex-1 bg-black" />;
  }

  if (!cameraPermission.granted) {
    return (
      <View className="flex-1 justify-center items-center bg-black p-5">
        <Text className="text-white text-center text-lg">Permissão da câmera necessária para continuar.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <CameraView style={StyleSheet.absoluteFill} facing="back" ref={cameraRef} />

      {/* Overlay fora do CameraView para evitar warning */}
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none" className="bg-black/30 justify-between items-center p-8">
        <View className="absolute w-64 h-96" />

        {isProcessing && (
          <View style={StyleSheet.absoluteFill} className="bg-black/50 justify-center items-center">
            <ActivityIndicator size="large" color="white" />
            <Text className="text-white text-lg mt-4">
              {lang === "en" ? "Analyzing dish..." : "Analisando prato..."}
            </Text>
          </View>
        )}

        <View />

        <View className="w-full">
          <TouchableOpacity onPress={takePicture} disabled={isProcessing} className="self-center">
            <Ionicons name="aperture" size={80} color="white" />
          </TouchableOpacity>

          <View className="flex-row justify-center items-center w-full mt-8">
            <TouchableOpacity onPress={selectFromGallery} disabled={isProcessing} className="p-3 bg-black/40 rounded-full">
              <Ionicons name="images-outline" size={32} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
