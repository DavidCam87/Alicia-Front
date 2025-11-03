import { Box, Container, Text, SimpleGrid, VStack, Heading, HStack, Icon, Button, Link } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Linkedin, Phone } from 'lucide-react';
import Editable from './Editable';

const MotionBox = motion(Box);

export default function Contact({ content }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  if (!content) return null;

  const emailLink = `mailto:${content.email?.text}`;
  const linkedinLink = `https://${content.linkedin?.text}`;

  return (
    <Box id="contact" py={{ base: 16, md: 20 }} bg="brand.900" color="brand.50">
      <Container maxW="container.lg">
        <VStack spacing={{ base: 10, md: 16 }} ref={ref}>
          <MotionBox
            textAlign="center"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Editable as={Heading} contentItem={content.title} size={{ base: "xl", md: "2xl" }} color="white" fontFamily="heading" mb={4}>
              {content.title?.text}
            </Editable>
            <Editable as={Text} contentItem={content.description} fontSize={{ base: "md", md: "lg" }} color="brand.200" maxW="2xl" mx="auto">
              {content.description?.text}
            </Editable>
          </MotionBox>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 10, md: 12 }} w="100%">
            <VStack spacing={6} align="flex-start">
              <HStack align="flex-start" spacing={4}>
                <Icon as={Mail} boxSize={6} color="accent.500" mt={1} />
                <VStack align="flex-start" spacing={0}>
                  <Text fontWeight="bold" color="white">Email</Text>
                  <Editable as={Link} href={emailLink} isExternal contentItem={content.email} color="brand.100" _hover={{ color: 'accent.500' }}>
                    {content.email?.text}
                  </Editable>
                </VStack>
              </HStack>
              <HStack align="flex-start" spacing={4}>
                <Icon as={Linkedin} boxSize={6} color="accent.500" mt={1} />
                <VStack align="flex-start" spacing={0}>
                  <Text fontWeight="bold" color="white">LinkedIn</Text>
                  <Editable as={Link} href={linkedinLink} isExternal contentItem={content.linkedin} color="brand.100" _hover={{ color: 'accent.500' }}>
                    {content.linkedin?.text}
                  </Editable>
                </VStack>
              </HStack>
              <HStack align="flex-start" spacing={4}>
                <Icon as={Phone} boxSize={6} color="accent.500" mt={1} />
                <VStack align="flex-start" spacing={0}>
                  <Text fontWeight="bold" color="white">Teléfono</Text>
                  <Editable as={Text} contentItem={content.phone} color="brand.100">
                    {content.phone?.text}
                  </Editable>
                </VStack>
              </HStack>
            </VStack>

            <VStack spacing={4} align={{ base: "stretch", md: "flex-start" }} justify="center">
              <Button as={Link} href={emailLink} isExternal size="lg" leftIcon={<Mail />}>
                Enviar un Email
              </Button>
              <Button as={Link} href={linkedinLink} isExternal size="lg" leftIcon={<Linkedin />}
                variant="outline"
                color="white"
                borderColor="brand.300"
                _hover={{ bg: 'white', color: 'brand.900' }}>
                Ver perfil de LinkedIn
              </Button>
            </VStack>
          </SimpleGrid>
        </VStack>
      </Container>
    </Box>
  );
}