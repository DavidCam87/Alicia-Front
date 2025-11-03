import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  colors: {
    brand: {
      50: '#F5F5F5',    // Gris muy claro (fondo)
      100: '#E0E0E0',   // Gris claro
      200: '#BDBDBD',
      300: '#9E9E9E',
      400: '#757575',
      500: '#616161',
      600: '#424242',   // Texto secundario
      700: '#212121',   // Texto principal
      800: '#1A1A1A',
      900: '#111111',   // Negro
    },
    accent: { // Usaremos un verde esmeralda como acento
      50: '#E6F6F0',
      100: '#C2E8D9',
      200: '#9DDBC2',
      300: '#78CFA9',
      400: '#53C391',
      500: '#2EB679', // Acento principal
      600: '#259261',
      700: '#1C6D49',
      800: '#134931',
      900: '#092419',
    }
  },
  fonts: {
    heading: "'Arista Light', sans-serif",
    body: "'Arista Light', sans-serif",
    logo: "'Arista Light', sans-serif",
  },
  styles: {
    global: {
      body: {
        bg: 'brand.50',
        color: 'brand.700',
      },
      '::selection': {
        background: 'accent.500',
        color: 'white',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 'bold',
        borderRadius: 'sm',
      },
      variants: {
        solid: {
          bg: 'accent.500',
          color: 'white',
          _hover: {
            bg: 'accent.600',
            transform: 'translateY(-2px)',
          },
          transition: 'all 0.2s ease',
        },
        outline: {
          borderColor: 'brand.700',
          color: 'brand.700',
          _hover: {
            bg: 'brand.700',
            color: 'white',
          },
          transition: 'all 0.2s ease',
        },
      },
    },
    Heading: {
      baseStyle: {
        fontWeight: '900',
      }
    }
  },
});

export default theme;