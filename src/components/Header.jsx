import React, { useState, useEffect } from 'react';
import { Box, Flex, Text, IconButton, Button, Stack, Collapse, useDisclosure, Container, } from '@chakra-ui/react';
import { Menu, X, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { scrollToTop } from '../utils/scroll.js';

const MotionBox = motion(Box);

const NavItem = ({ children, href, ...props }) => {
  return (
    <Button
      as="a"
      href={href}
      variant="ghost"
      fontWeight="bold"
      fontSize="sm"
      textTransform="uppercase"
      letterSpacing="wide"
      _hover={{
        color: 'accent.500',
        bg: 'brand.100'
      }}
      transition="all 0.2s ease"
      {...props}
    >
      {children}
    </Button>
  );
};

export default function Header() {
  const { isOpen, onToggle, onClose } = useDisclosure();
  const [scrolled, setScrolled] = useState(false);
  const { isLoggedIn, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const textColor = 'brand.800';
  const bgColor = 'brand.50';

  return (
    <MotionBox
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={1000}
      bg={bgColor}
      boxShadow={scrolled ? 'sm' : 'none'}
      borderBottom="1px solid"
      borderColor={scrolled ? 'brand.100' : 'transparent'}
      transition="all 0.3s ease"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
    >
      <Container maxW="container.xl">
        <Flex
          py={4}
          align="center"
          justify="space-between"
        >
          <Box onClick={scrollToTop} cursor="pointer" _hover={{ textDecoration: 'none' }}>
            <Text
              fontSize="2xl"
              fontWeight="900"
              color={textColor}
              fontFamily="logo"
              transition="color 0.3s ease"
            >
              ALICIA LAO
            </Text>
          </Box>

          <Flex display={{ base: 'none', md: 'flex' }} gap={1} align="center">
            <NavItem href="#home" color={textColor}>Home</NavItem>
            <NavItem href="#projects" color={textColor}>Proyectos</NavItem>
            <NavItem href="#about" color={textColor}>Sobre Mí</NavItem>
            <NavItem href="#contact" color={textColor}>Contacto</NavItem>
            {isLoggedIn && (
              <Button size="sm" colorScheme="red" leftIcon={<LogOut size={16} />} onClick={logout} ml={4}>
                Salir
              </Button>
            )}
          </Flex>

          <IconButton
            onClick={onToggle}
            icon={isOpen ? <X size={20} /> : <Menu size={20} />}
            variant="ghost"
            aria-label="Toggle Menu"
            display={{ base: 'flex', md: 'none' }}
            color={textColor}
          />
        </Flex>

        {/* Menú Móvil */}
        <Collapse in={isOpen} animateOpacity>
          <Box pb={4} display={{ md: 'none' }} bg="brand.50" shadow="md">
            <Stack spacing={1}>
              <NavItem href="#home" color={textColor} onClick={onClose} >Home</NavItem>
              <NavItem href="#projects" color={textColor} onClick={onClose}>Proyectos</NavItem>
              <NavItem href="#about" color={textColor} onClick={onClose}>Sobre Mí</NavItem>
              <NavItem href="#contact" color={textColor} onClick={onClose}>Contacto</NavItem>
              {isLoggedIn && (
                <Button size="sm" colorScheme="red" leftIcon={<LogOut size={16} />} onClick={() => { logout(); onClose(); }} mt={2}>
                  Salir
                </Button>
              )}
            </Stack>
          </Box>
        </Collapse>
      </Container>
    </MotionBox>
  );
}