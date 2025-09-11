import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "./App";

// Importar estilos de PrimeReact y temas
import "primereact/resources/themes/lara-light-blue/theme.css"; // Puedes cambiar el tema si quieres
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";

// Mi CSS global
import "./styles/global.css";

// Importar el CarritoProvider
import { CarritoProvider } from "./context/CarritoContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CarritoProvider>
      <App />
    </CarritoProvider>
  </StrictMode>
);
