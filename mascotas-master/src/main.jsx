import { createRoot } from 'react-dom/client'
import {StrictMode} from 'react'
import App from './App'


// Importar estilos de PrimeReact y temas
import 'primereact/resources/themes/lara-light-blue/theme.css'; // Puedes cambiar el tema si quieres
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

// Tu propio CSS global (si lo tienes, opcional)
import './styles/global.css'; // Si tienes uno general, puedes usarlo aquí también


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode>
)
