import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box, Spinner, Center } from '@chakra-ui/react';
import { useContent } from './context/ContentContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLogin from './pages/AdminLogin';
import ScrollToTopButton from './components/ScrollToTopButton';

function MainPage() {
  const { content, loading } = useContent();

  if (loading) {
    return (
      <Center height="100vh" bg="brand.50">
        <Spinner size="xl" color="accent.500" />
      </Center>
    );
  }

  if (!content) {
    return <Center height="100vh">No se pudo cargar el contenido.</Center>
  }

  return (
    <Box bg="brand.50">
      <Header />
      <Hero content={content.hero} />
      <Projects content={content.projects} />
      <About content={content.about} />
      <Contact content={content.contact} />
      <Footer content={content.footer} />
      <ScrollToTopButton />
    </Box>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/" element={<MainPage />} />
    </Routes>
  );
}

export default App;