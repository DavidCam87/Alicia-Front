import axios from 'axios';

// La URL base se tomará de la variable de entorno,
// de lo contrario, usará una ruta relativa para el proxy local.
const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: baseURL,
});

export default api;