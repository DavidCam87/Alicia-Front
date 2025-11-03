import { Box, Container, Text, VStack, Divider, HStack, Link } from '@chakra-ui/react';
import Editable from './Editable';

export default function Footer({ content }) {
  if (!content) return null;

  return (
    <Box bg="brand.50" color="brand.600" py={12}>
      <Container maxW="container.xl">
        <VStack spacing={8}>
          <Divider borderColor="brand.200" />
          <HStack
            justify="space-between"
            align="center"
            width="100%"
            flexDirection={{ base: 'column', md: 'row' }}
            spacing={{ base: 4, md: 0 }}
          >
            <Text fontSize="sm" fontFamily="logo" fontWeight="bold" color="brand.800">
              ALICIA LAO RAMOS
            </Text>
            <Editable as={Text} contentItem={content.copyright} fontSize="sm" color="brand.600" textAlign={{ base: 'center', md: 'right' }}>
              {content.copyright.text}
            </Editable>
          </HStack>
        </VStack>
      </Container>
    </Box>
  );
}