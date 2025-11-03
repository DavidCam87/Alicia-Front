import React, { useRef } from 'react';
import { Box, Container, Heading, Text, VStack, IconButton, Flex, Spinner } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { Upload } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useImageUpload } from '../hooks/useImageUpload';
import Editable from './Editable';

const MotionVStack = motion(VStack);

export default function Hero({ content }) {
  const { isLoggedIn } = useAuth();
  const fileInputRef = useRef(null);
  const { uploadImage, isUploading } = useImageUpload();

  if (!content) return null;

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    await uploadImage(
      `/content/item/image/${content.heroImage.id}`,
      file,
      { successTitle: "Imagen de fondo actualizada" }
    );

    event.target.value = null;
  };

  return (
    <Box
      id="home"
      minH={{ base: '80vh', md: '100vh' }}
      position="relative"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bg="brand.50"
      pt={24}
    >
      <Box
        position="absolute" top={0} left={0} right={0} bottom={0}
        bgImage={`url('${content.heroImage?.src}')`}
        bgSize="cover" bgPosition="center" bgAttachment="fixed"
        opacity={0.6}
      />

      {isUploading && (
        <Flex position="absolute" top={0} left={0} right={0} bottom={0} bg="rgba(255, 255, 255, 0.8)" zIndex="5" align="center" justify="center">
          <Spinner size="xl" color="accent.500" />
        </Flex>
      )}

      {isLoggedIn && (
        <>
          <IconButton
            icon={<Upload size={18} />}
            onClick={() => fileInputRef.current?.click()}
            colorScheme="green"
            size="md"
            aria-label="Cambiar imagen de fondo"
            position="absolute"
            top={24}
            left={6}
            zIndex={15}
            isRound
          />
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            accept="image/*"
            onChange={handleFileChange}
          />
        </>
      )}

      <Container maxW="container.lg" position="relative" zIndex={2}>
        <MotionVStack
          spacing={0}
          align="flex-start"
          textAlign="left"
          color="brand.800"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Editable
            as={Heading}
            contentItem={content.title}
            fontSize={{ base: '5xl', md: '7xl', lg: '8xl' }}
            fontWeight="900"
            fontFamily="heading"
            lineHeight="1.1"
            color="brand.50"
          >
            {content.title?.text}
          </Editable>

          <Editable
            as={Text}
            contentItem={content.subtitle}
            fontSize={{ base: 'lg', md: 'xl' }}
            fontWeight="light"
            fontFamily="body"
            color="brand.50"
            maxW="600px"
          >
            {content.subtitle?.text}
          </Editable>
        </MotionVStack>
      </Container>
    </Box>
  );
}