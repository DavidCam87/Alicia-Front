import React, { useState, useEffect, useRef } from 'react';
import {
  Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton,
  VStack, Heading, Text, Box, Image, IconButton,
  useToast, Button, Flex, Spinner
} from '@chakra-ui/react';
import { ChevronLeft, ChevronRight, Upload, Trash2, PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import api from '../api/api';
import Editable from './Editable';
import { useImageUpload } from '../hooks/useImageUpload';

export default function ProjectDetailModal({ isOpen, onClose, project }) {
  const { isLoggedIn, token } = useAuth();
  const { refreshContent } = useContent();
  const toast = useToast();

  const [currentIndex, setCurrentIndex] = useState(0);

  const { uploadImage: addImage, isUploading: isAdding } = useImageUpload();
  const { uploadImage: replaceImage, isUploading: isReplacing } = useImageUpload();
  const isUploading = isAdding || isReplacing;
  const addImageInputRef = useRef(null);
  const replaceImageInputRef = useRef(null);

  useEffect(() => {
    setCurrentIndex(0);
  }, [project]);

  if (!project) return null;

  const gallery = project.galleryImages || [];
  const currentImage = gallery[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const authHeaders = (isFormData = false) => ({
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': isFormData ? 'multipart/form-data' : 'application/json'
    }
  });

  const handleAddImage = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    await addImage(
      `/content/collection/projects/${project.id}/gallery`,
      file,
      { successTitle: "Imagen añadida" }
    );

    event.target.value = null;
    setCurrentIndex(gallery.length);
  };

  const handleReplaceImage = async (event, imageId) => {
    const file = event.target.files[0];
    if (!file || !imageId) return;

    await replaceImage(
      `/content/item/image/${imageId}`,
      file,
      { successTitle: "Imagen actualizada" }
    );

    event.target.value = null;
  };

  const handleDeleteImage = async (imageId) => {
    if (!imageId || !window.confirm("¿Eliminar esta imagen de la galería?")) return;

    try {
      await api.delete(`/content/collection/projects/${project.id}/gallery/${imageId}`, authHeaders());
      toast({ title: "Imagen eliminada", status: "success" });
      await refreshContent();
      setCurrentIndex(0);
    } catch (error) {
      toast({ title: "Error al eliminar imagen", status: "error" });
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl" isCentered motionPreset="slideInBottom">
      <ModalOverlay bg="blackAlpha.800" />
      <ModalContent bg="brand.50" maxH="90vh">
        <ModalCloseButton zIndex="overlay" />
        <ModalBody p={{ base: 6, md: 10 }} overflowY="auto">
          {/* 'isUploading' es el estado combinado */}
          {isUploading && (
            <Flex position="absolute" top={0} left={0} right={0} bottom={0} bg="rgba(255, 255, 255, 0.8)" zIndex="50" align="center" justify="center" borderRadius="md">
              <Spinner size="xl" color="accent.500" />
            </Flex>
          )}

          <VStack spacing={{ base: 6, md: 8 }} align="stretch">
            <Box
              position="relative"
              w="100%"
              h={{ base: "300px", md: "500px" }}
              bg="brand.100"
              borderRadius="md"
              overflow="hidden"
            >
              {gallery.length > 0 ? (
                <>
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt || project.title?.text}
                    w="100%"
                    h="100%"
                    objectFit="cover"
                    borderRadius="md"
                  />

                  {isLoggedIn && currentImage && (
                    <>
                      <IconButton
                        icon={<Upload size={16} />}
                        onClick={() => replaceImageInputRef.current?.click()}
                        colorScheme="green" size="sm" aria-label="Reemplazar imagen"
                        position="absolute" top={2} left={2} zIndex={10} isRound
                        isLoading={isReplacing} // --- Añadido: loading state individual ---
                      />
                      <input
                        type="file" ref={replaceImageInputRef} style={{ display: 'none' }} accept="image/*"
                        onChange={(e) => handleReplaceImage(e, currentImage.id)}
                      />
                      <IconButton
                        icon={<Trash2 size={16} />}
                        onClick={() => handleDeleteImage(currentImage.id)}
                        colorScheme="red" size="sm" aria-label="Eliminar imagen"
                        position="absolute" top={2} right={2} zIndex={10} isRound
                      />
                    </>
                  )}
                  {gallery.length > 1 && (
                    <>
                      <IconButton
                        icon={<ChevronLeft />}
                        onClick={handlePrev}
                        aria-label="Anterior"
                        position="absolute" left={2} top="50%" transform="translateY(-50%)"
                        isRound variant="solid" colorScheme="blackAlpha"
                      />
                      <IconButton
                        icon={<ChevronRight />}
                        onClick={handleNext}
                        aria-label="Siguiente"
                        position="absolute" right={2} top="50%" transform="translateY(-50%)"
                        isRound variant="solid" colorScheme="blackAlpha"
                      />
                    </>
                  )}
                </>
              ) : (
                <Flex align="center" justify="center" h="100%">
                  <Text color="brand.500">No hay imágenes en la galería.</Text>
                </Flex>
              )}
            </Box>

            {/* --- Sección de Contenido --- */}
            <VStack
              spacing={5}
              align="flex-start"
              w="100%"
            >
              {isLoggedIn && (
                <>
                  <Button
                    onClick={() => addImageInputRef.current?.click()}
                    colorScheme="green"
                    leftIcon={<PlusCircle size={18} />}
                    w="100%"
                    isLoading={isAdding}
                  >
                    Añadir Imagen a Galería
                  </Button>
                  <input
                    type="file" ref={addImageInputRef} style={{ display: 'none' }} accept="image/*"
                    onChange={handleAddImage}
                  />
                </>
              )}
              <Editable as={Heading} contentItem={project.title} size={{ base: "xl", md: "2xl" }} fontFamily="heading" color="brand.800">
                {project.title?.text}
              </Editable>
              <Editable as={Text} contentItem={project.category} color="accent.600" fontSize="md" fontWeight="bold" textTransform="uppercase" letterSpacing="wide">
                {project.category?.text}
              </Editable>
              <Editable as={Text} contentItem={project.description} color="brand.600" fontSize={{ base: "md", md: "lg" }} lineHeight="tall">
                {project.description?.text}
              </Editable>
            </VStack>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}