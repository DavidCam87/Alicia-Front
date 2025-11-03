/**
 * Desplaza la ventana suavemente hasta la parte superior.
 */
export const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
};