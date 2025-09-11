import { BrowserRouter, Route, Routes } from "react-router-dom";

import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import Layout from "../components/layouts/Layout";
import Artistas from "../pages/ArtistaPage";
import MyAcount from "../pages/MyAcount";
import Register from "../pages/Register";
import CarritoPage from "../pages/CarritoPage";

import ClientesPage from "../pages/ClientesPage";
import LoginCliente from "../pages/LoginCliente";
import FormularioCliente from "../components/basics/FormularioCliente"; // para registrar cliente
import ServiciosPage from "../pages/ServiciosPage";
import CitasPage from "../pages/CitasPage";



const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="artistas" element={<Artistas />} />
          <Route path="mi-cuenta" element={<MyAcount />} />
          <Route path="registrar" element={<Register />} />

          {/* ✅ RUTAS PARA CLIENTE */}
          <Route path="clientes" element={<ClientesPage />} />
          <Route path="login-cliente" element={<LoginCliente />} />
          <Route path="registrar-cliente" element={<FormularioCliente />} />
          <Route path="/servicios" element={<ServiciosPage />} />
          <Route path="citas" element={<CitasPage />} />
          <Route path="carrito" element={<CarritoPage />} />

          
        </Route>

        {/* 404 Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
