import React, { useState, useEffect } from 'react';
import { IconButton, Fade } from '@chakra-ui/react';
import { ArrowUp } from 'lucide-react';
import { scrollToTop } from '../utils/scroll.js';

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 400) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <Fade in={isVisible}>
      <IconButton
        icon={<ArrowUp />}
        onClick={scrollToTop}
        position="fixed"
        bottom="20px"
        right="20px"
        zIndex="tooltip"
        colorScheme="purple"
        isRound
        aria-label="Volver arriba"
      />
    </Fade>
  );
};

export default ScrollToTopButton;