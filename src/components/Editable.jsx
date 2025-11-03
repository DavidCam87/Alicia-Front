import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useContent } from '../context/ContentContext';
import {
  Box, Button, Input, useToast, Textarea,
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody, ModalFooter, ModalCloseButton, useDisclosure, IconButton
} from '@chakra-ui/react';
import { Edit } from 'lucide-react';
import api from '../api/api';

const Editable = ({ contentItem, as = 'p', type = 'text', children, ...props }) => {
  const { isLoggedIn, token } = useAuth();
  const { refreshContent } = useContent();
  const [currentText, setCurrentText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  useEffect(() => {
    setCurrentText(children || '');
  }, [children]);

  const authHeaders = { headers: { Authorization: `Bearer ${token}` } };

  const handleOpenEditModal = () => {
    setCurrentText(children || '');
    onOpen();
  }

  const handleSaveText = async () => {
    setIsLoading(true);
    try {
      await api.put(`/content/item/text/${contentItem.id}`, { text: currentText }, authHeaders);
      toast({ title: "Contenido guardado", status: "success", duration: 2000, isClosable: true });
      await refreshContent();
      onClose();
    } catch (error) {
      const errorMsg = error.response?.data?.message || "No se pudo actualizar el contenido.";
      toast({ title: "Error al guardar", description: errorMsg, status: "error", duration: 4000, isClosable: true });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isLoggedIn) {
    const Component = as;
    return <Component {...props}>{children}</Component>;
  }

  const isMultiline = typeof children === 'string' && children.length > 80;

  return (
    <Box
      position="relative"
      _hover={{ '& > .edit-icon-button': { opacity: 1 } }}
      minH="24px"
      w="100%"
    >
      {React.createElement(as, { ...props }, children)}

      {type === 'text' && (
        <IconButton
          className="edit-icon-button"
          icon={<Edit size={12} />}
          onClick={handleOpenEditModal}
          size="xs"
          colorScheme="blue"
          aria-label="Editar texto"
          position="absolute"
          top="4px"
          right="4px"
          zIndex={10}
          isRound
          opacity={0}
          transition="opacity 0.2s ease-in-out"
        />
      )}

      <Modal isOpen={isOpen} onClose={onClose} size="2xl" isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Editar Contenido</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {isMultiline ? (
              <Textarea value={currentText} onChange={(e) => setCurrentText(e.target.value)} minHeight="250px" resize="both" />
            ) : (
              <Input value={currentText} onChange={(e) => setCurrentText(e.target.value)} />
            )}
          </ModalBody>
          <ModalFooter>
            <Button colorScheme="red" variant="ghost" mr={3} onClick={onClose}>Cancelar</Button>
            <Button colorScheme="green" onClick={handleSaveText} isLoading={isLoading}>Guardar Cambios</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default Editable;