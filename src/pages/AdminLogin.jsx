import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import { Box, Button, Container, FormControl, FormLabel, Input, VStack, Heading, useToast } from '@chakra-ui/react';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      login(response.data.token);
      navigate('/');
      toast({ title: "Sesión iniciada", status: "success", duration: 3000, isClosable: true });
    } catch (error) {
      toast({
        title: 'Error de autenticación.',
        description: 'Email o contraseña incorrectos.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container centerContent py={{ base: 8, md: 16 }}>
      <VStack
        as="form"
        onSubmit={handleSubmit}
        spacing={6}
        p={8}
        w="100%"
        maxW="400px"
        bg="white"
        borderWidth={1}
        borderColor="gray.200"
        borderRadius="xl"
        boxShadow="lg"
      >
        <Heading as="h1" size="lg" color="brand.700">Admin Login</Heading>
        <FormControl isRequired>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            placeholder="admin@heylum.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Contraseña</FormLabel>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </FormControl>
        <Button
          type="submit"
          width="full"
          isLoading={isLoading}
        >
          Iniciar Sesión
        </Button>
      </VStack>
    </Container>
  );
};

export default AdminLogin;