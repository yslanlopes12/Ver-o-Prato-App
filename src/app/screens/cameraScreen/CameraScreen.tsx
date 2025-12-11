// app/(tabs)/camera.tsx

import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import Constants from 'expo-constants';
import * as ImageManipulator from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Prediction } from '../../../types';

// =======================
// API BASE URL TIPADA
// =======================
const API_URL =
  Constants?.expoConfig?.extra?.EXPO_BASE_URL ??
  process.env.EXPO_PUBLIC_BASE_URL ??
  "";

export default function CameraScreen() {
  const router = useRouter();

  // =======================
  // PERMISSÕES
  // =======================
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [galleryPermission, requestGalleryPermission] = ImagePicker.useMediaLibraryPermissions();

  // =======================
  // CAMERA REF TIPADO
  // =======================
  const cameraRef = useRef<CameraView>(null);

  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  useEffect(() => {
    if (!cameraPermission?.granted) {
      requestCameraPermission();
    }
    if (!galleryPermission?.granted) {
      requestGalleryPermission();
    }
  }, [cameraPermission, galleryPermission]);


  // =======================
  // PROCESSAR IMAGEM
  // =======================
  const processAndUploadImage = async (uri: string) => {
    setIsProcessing(true);

    try {
      const manipulatedImage = await ImageManipulator.manipulateAsync(
        uri,
        [{ resize: { width: 800 } }],
        { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
      );

      const formData = new FormData();
      formData.append('file', {
        uri: manipulatedImage.uri,
        name: `photo.jpg`,
        type: 'image/jpeg',
      } as any);

      // 🔥 Aqui vai para sua rota FastAPI:
      // POST /vision/predict
      const response = await fetch(`${API_URL}/vision/predict`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        console.log(await response.text());
        throw new Error("Erro ao enviar imagem para análise");
      }

      const result: { predictions: Prediction[] } = await response.json();

      router.push({
        pathname: `/screens/cameraScreen/result`,
        params: {
          photoUri: uri,
          predictions: JSON.stringify(result.predictions),
        },
      });

    } catch (error: any) {
      console.error(error);
      Alert.alert('Erro', error.message || 'Não foi possível processar a imagem.');
    } finally {
      setIsProcessing(false);
    }
  };


  // =======================
  // TIRAR FOTO
  // =======================
  const takePicture = async () => {
    if (!cameraRef.current || isProcessing) return;

    try {
      const photo = await cameraRef.current.takePictureAsync();
      if (photo?.uri) {
        await processAndUploadImage(photo.uri);
      }
    } catch (error) {
      console.log("Erro ao tirar foto:", error);
    }
  };


  // =======================
  // SELECIONAR DA GALERIA
  // =======================
  const selectFromGallery = async () => {
    if (!galleryPermission?.granted) {
      const { status } = await requestGalleryPermission();
      if (status !== 'granted') {
        return Alert.alert('Permissão necessária', 'Acesso à galeria é obrigatório.');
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


  // =======================
  // UI DE PERMISSÃO
  // =======================
  if (!cameraPermission?.granted) {
    return (
      <View className="flex-1 justify-center items-center bg-black p-5">
        <Text className="text-white text-center text-lg">
          Permissão da câmera necessária para continuar.
        </Text>
      </View>
    );
  }


  // =======================
  // UI PRINCIPAL
  // =======================
  return (
    <View className="flex-1 bg-black">
      <CameraView
        style={StyleSheet.absoluteFill}
        ref={cameraRef}
        facing="back"
      />

      {/* Camada de Controles (sem children dentro do CameraView!) */}
      <View style={StyleSheet.absoluteFill} className="justify-between p-8">

        {isProcessing && (
          <View style={StyleSheet.absoluteFill} className="bg-black/70 justify-center items-center">
            <ActivityIndicator size="large" color="white" />
            <Text className="text-white text-lg mt-4">Analisando prato...</Text>
          </View>
        )}

        <View />

        {/* Botão de captura */}
        <View className="items-center mb-10">
          <TouchableOpacity onPress={takePicture} disabled={isProcessing}>
            <Ionicons name="aperture" size={80} color="white" />
          </TouchableOpacity>

          <View className="flex-row justify-around items-center w-full mt-8">
            <TouchableOpacity onPress={selectFromGallery} disabled={isProcessing}>
              <Ionicons name="images-outline" size={32} color="white" />
            </TouchableOpacity>

            <Ionicons name="aperture-sharp" size={40} color="#3b82f6" />

            <Ionicons name="happy-outline" size={32} color="white" />
            <Ionicons name="person-outline" size={32} color="white" />
          </View>
        </View>
      </View>
    </View>
  );
}
