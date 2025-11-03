import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import { useToast } from '@chakra-ui/react';
import api from '../api/api';

/**
 * Un Hook personalizado para manejar la subida de imágenes.
 * Encapsula el estado de carga, la llamada a la API,
 * los toasts y el refresco de contenido.
 */
export const useImageUpload = () => {
  const [isUploading, setIsUploading] = useState(false);
  const { token } = useAuth();
  const { refreshContent } = useContent();
  const toast = useToast();

  /**
   * Sube un archivo a una URL de la API.
   * @param {string} url - El endpoint de la API al que se subirá la imagen.
   * @param {File} file - El archivo a subir.
   * @param {object} [options] - Opciones para los mensajes de toast.
   * @param {string} [options.successTitle] - Título del toast de éxito.
   * @param {string} [options.errorTitle] - Título del toast de error.
   */
  const uploadImage = async (url, file, options = {}) => {
    const {
      successTitle = "Imagen actualizada",
      errorTitle = "Error al subir la imagen"
    } = options;

    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      await api.post(url, formData, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` },
      });

      toast({ title: successTitle, status: "success", duration: 2000, isClosable: true });
      await refreshContent();

    } catch (error) {
      toast({ title: errorTitle, status: "error", duration: 3000, isClosable: true });
    } finally {
      setIsUploading(false);
    }
  };

  return { uploadImage, isUploading };
};