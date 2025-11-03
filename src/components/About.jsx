import React, { useRef } from 'react';
import {
  Box, Container, Text, SimpleGrid, VStack, Heading, Image,
  Button, IconButton, useToast, Flex, Spinner
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import api from '../api/api';
import { PlusCircle, Upload, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import Editable from './Editable';
import { useImageUpload } from '../hooks/useImageUpload';

const MotionBox = motion(Box);

const AboutImageCard = ({ image }) => {
  const { uploadImage, isUploading } = useImageUpload();
  const { token } = useAuth();
  const { refreshContent } = useContent();
  const toast = useToast();

  const fileInputRef = useRef(null);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    await uploadImage(`/content/item/image/${image.id}`, file);
    event.target.value = null;
  };

  const handleDelete = async () => {
    if (window.confirm("¿Estás seguro de que quieres eliminar esta imagen?")) {
      try {
        await api.delete(`/content/collection/about/${image.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast({ title: "Imagen eliminada", status: "success", duration: 2000, isClosable: true });
        await refreshContent();
      } catch (error) {
        toast({ title: "Error al eliminar", status: "error", duration: 3000, isClosable: true });
      }
    }
  };

  return (
    <Box position="relative">
      {isUploading && (
        <Flex position="absolute" top={0} left={0} right={0} bottom={0} bg="rgba(255, 255, 255, 0.8)" zIndex="30" align="center" justify="center" borderRadius="sm">
          <Spinner size="xl" color="accent.500" />
        </Flex>
      )}
      <IconButton icon={<Upload size={16} />} onClick={() => fileInputRef.current?.click()} colorScheme="green" size="sm" aria-label="Cambiar imagen" position="absolute" top={2} left={2} zIndex={10} isRound />
      <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/*" onChange={handleFileChange} />
      <IconButton icon={<Trash2 size={16} />} onClick={handleDelete} colorScheme="red" size="sm" aria-label="Eliminar imagen" position="absolute" top={2} right={2} zIndex={10} isRound />
      <Image
        src={image.src}
        alt={image.alt}
        borderRadius="sm"
        shadow="md"
        objectFit="cover"
        w="100%"
      />
    </Box>
  );
};

export default function About({ content }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { isLoggedIn } = useAuth();
  const { uploadImage, isUploading } = useImageUpload();
  const newFileInputRef = useRef(null);

  const handleUploadNewPhoto = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    await uploadImage('/content/collection/about', file, {
      successTitle: "Foto añadida",
      errorTitle: "No se pudo añadir la foto."
    });
    event.target.value = null;
  };

  if (!content) return null;

  return (
    <Box id="about" py={{ base: 16, md: 20 }} bg="brand.100">
      <Container maxW="container.xl">
        <VStack spacing={{ base: 12, md: 16 }} ref={ref}>
          <MotionBox textAlign="center" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <Editable as={Heading} contentItem={content.title} size={{ base: "xl", md: "2xl" }} color="brand.700" fontFamily="heading" mb={4}>{content.title?.text}</Editable>
            <Editable as={Text} contentItem={content.subtitle} fontSize={{ base: "md", md: "lg" }} color="brand.600" maxW="2xl" mx="auto">{content.subtitle?.text}</Editable>
          </MotionBox>

          <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={{ base: 10, lg: 16 }} alignItems="center">
            <MotionBox order={{ base: 2, lg: 1 }} initial={{ opacity: 0, x: -50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
              <VStack spacing={5} align="flex-start" textAlign="left">
                <Editable as={Heading} contentItem={content.heading} size="lg" color="brand.800" fontFamily="heading">{content.heading?.text}</Editable>
                <Editable as={Text} contentItem={content.paragraph1} color="brand.600" fontSize="md" lineHeight="tall">{content.paragraph1?.text}</Editable>
                <Editable as={Text} contentItem={content.paragraph2} color="brand.600" fontSize="md" lineHeight="tall">{content.paragraph2?.text}</Editable>
              </VStack>
            </MotionBox>

            <MotionBox order={{ base: 1, lg: 2 }} w="100%" h="100%" initial={{ opacity: 0, x: 50 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
              <VStack spacing={6}>
                {isLoggedIn && (
                  <>
                    <Button onClick={() => newFileInputRef.current?.click()} colorScheme="green" leftIcon={<PlusCircle />} isLoading={isUploading} loadingText="Subiendo Foto...">Añadir Foto</Button>
                    <input type="file" ref={newFileInputRef} style={{ display: 'none' }} accept="image/*" onChange={handleUploadNewPhoto} />
                  </>
                )}
                <SimpleGrid columns={{ base: 1, md: content.images?.length > 1 ? 2 : 1 }} spacing={4} w="450px" h="450px">
                  {content.images?.map((image) => (
                    isLoggedIn
                      ? <AboutImageCard key={image.id} image={image} />
                      : <Image key={image.id} src={image.src} alt={image.alt} borderRadius="100%" shadow="lg" objectFit="cover" w="100%" h="100%" loading="lazy" />
                  ))}
                </SimpleGrid>
              </VStack>
            </MotionBox>
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}