import React, { useRef, useState, useEffect } from 'react';
import {
  Box, Container, Text, SimpleGrid, Card, CardBody, Image,
  Stack, Heading, VStack, HStack, Button, IconButton, useToast, Flex, Spinner,
  useDisclosure
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import api from '../api/api';
import { PlusCircle, Trash2, Upload } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import Editable from './Editable';
import ProjectDetailModal from './ProjectDetailModal';
import { useImageUpload } from '../hooks/useImageUpload';

const MotionCard = motion(Card);
const MotionBox = motion(Box);

const ProjectCard = ({ project, index, onOpen }) => {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { isLoggedIn, token } = useAuth();
  const { refreshContent } = useContent();
  const toast = useToast();
  const fileInputRef = useRef(null);
  const { uploadImage, isUploading } = useImageUpload();

  const handleFileChange = async (event) => {
    event.stopPropagation();
    const file = event.target.files[0];
    if (!file) return;
    await uploadImage(`/content/item/image/${project.thumbnailImage.id}`, file);
    event.target.value = null;
  };

  const handleDelete = async (event) => {
    event.stopPropagation();
    if (window.confirm("¿Estás seguro de que quieres eliminar este proyecto?")) {
      try {
        await api.delete(`/content/collection/projects/${project.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast({ title: "Proyecto eliminado", status: "success", duration: 2000, isClosable: true });
        await refreshContent();
      } catch (error) {
        toast({ title: "Error al eliminar", description: "No se pudo eliminar el proyecto.", status: "error", duration: 3000, isClosable: true });
      }
    }
  };

  const handleIconClick = (e, callback) => {
    e.stopPropagation();
    callback();
  }

  return (
    <MotionCard
      ref={ref}
      height="100%"
      bg="brand.50"
      shadow="none"
      borderRadius="sm"
      variant="unstyled"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      position="relative"
      _hover={{ shadow: 'lg', transform: 'translateY(-4px)' }}
      onClick={() => onOpen(project)}
      cursor="pointer"
    >
      {/* 'isUploading' viene del hook de esta tarjeta */}
      {isUploading && (
        <Flex position="absolute" top={0} left={0} right={0} bottom={0} bg="rgba(255, 255, 255, 0.8)" zIndex="30" align="center" justify="center">
          <Spinner size="xl" color="accent.500" />
        </Flex>
      )}
      {isLoggedIn && (
        <>
          <IconButton
            icon={<Upload size={16} />}
            onClick={(e) => handleIconClick(e, () => fileInputRef.current?.click())}
            colorScheme="green" size="sm" aria-label="Cambiar foto" position="absolute" top={2} left={2} zIndex={10} isRound
          />
          <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept="image/*" onChange={handleFileChange} />
          <IconButton
            icon={<Trash2 size={16} />}
            onClick={handleDelete}
            colorScheme="red" size="sm" aria-label="Eliminar proyecto" position="absolute" top={2} right={2} zIndex={10} isRound
          />
        </>
      )}

      {/* ... (resto del JSX sin cambios) ... */}
      <Image
        src={project.thumbnailImage?.src}
        alt={project.title?.text}
        height={{ base: "250px", md: "400px" }}
        width="100%"
        objectFit="cover"
        borderRadius="sm"
        loading="lazy"
        pointerEvents="none"
      />
      <CardBody px={1} py={4} pointerEvents="none">
        <Stack spacing={2}>
          <HStack justify="space-between" align="flex-start">
            <VStack align="flex-start" spacing={0} flex={1}>
              <Editable as={Heading} contentItem={project.title} size="md" fontFamily="heading" color="brand.800">
                {project.title?.text}
              </Editable>
              <Editable as={Text} contentItem={project.category} color="brand.600" fontSize="sm" fontWeight="bold" textTransform="uppercase" letterSpacing="wide">
                {project.category?.text}
              </Editable>
            </VStack>
          </HStack>
          <Editable as={Text} contentItem={project.description} color="brand.600" fontSize="sm" lineHeight="base">
            {project.description?.text}
          </Editable>
        </Stack>
      </CardBody>
    </MotionCard>
  );
};

export default function Projects({ content }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { isLoggedIn, token } = useAuth();
  const { refreshContent } = useContent();
  const toast = useToast();

  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (selectedProject && content) {
      const freshProject = content.items.find(
        (p) => p.id === selectedProject.id
      );
      if (freshProject) {
        setSelectedProject(freshProject);
      }
    }
  }, [content, selectedProject]);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
    onOpen();
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    onClose();
  };

  const handleAddNewProject = async () => {
    try {
      await api.post('/content/collection/projects', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast({ title: "Proyecto añadido", description: "Ahora puedes editar el nuevo proyecto.", status: "success", duration: 3000, isClosable: true });
      await refreshContent();
    } catch (error) {
      toast({ title: "Error", description: "No se pudo añadir el proyecto.", status: "error", duration: 3000, isClosable: true });
    }
  };

  if (!content) return null;

  return (
    <Box id="projects" py={{ base: 16, md: 20 }} bg="brand.50">
      <Container maxW="container.xl">
        <VStack spacing={{ base: 8, md: 12 }} ref={ref}>
          <MotionBox
            textAlign="center"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Editable as={Heading} contentItem={content.title} size={{ base: "xl", md: "2xl" }} color="brand.700" fontFamily="heading" mb={4}>
              {content.title?.text}
            </Editable>
            <Editable as={Text} contentItem={content.description} fontSize={{ base: "md", md: "lg" }} color="brand.600" maxW="3xl" mx="auto">
              {content.description?.text}
            </Editable>
          </MotionBox>

          {isLoggedIn && (
            <Button onClick={handleAddNewProject} colorScheme="green" leftIcon={<PlusCircle size={18} />}>
              Añadir Nuevo Proyecto
            </Button>
          )}

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 6, md: 10 }} width="100%">
            {content.items?.map((project, index) => (
              <ProjectCard
                key={project.id || index}
                project={project}
                index={index}
                onOpen={handleOpenModal}
              />
            ))}
          </SimpleGrid>
        </VStack>
      </Container>

      <ProjectDetailModal
        isOpen={isOpen}
        onClose={handleCloseModal}
        project={selectedProject}
      />
    </Box>
  );
}