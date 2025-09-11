import { createContext, useContext, useState } from "react";

// Crear el contexto
const CarritoContext = createContext();

// Hook para usar el carrito más fácil
export const useCarrito = () => useContext(CarritoContext);

// Proveedor del carrito
export const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  // Añadir servicio al carrito
  const addToCarrito = (servicio) => {
    setCarrito((prev) => [...prev, servicio]);
  };

  // Eliminar servicio por id
  const removeFromCarrito = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  };

  // Vaciar carrito
  const clearCarrito = () => {
    setCarrito([]);
  };

  // Total
  const total = carrito.reduce((acc, item) => acc + item.precio, 0);

  return (
    <CarritoContext.Provider
      value={{ carrito, addToCarrito, removeFromCarrito, clearCarrito, total }}
    >
      {children}
    </CarritoContext.Provider>
  );
};
