import React from "react";
import "./header.css";
import logo from "../../assets/icons/logo-app.png";
import { Link } from "react-router-dom";
import videoSrc from "../../assets/gif-background-header.mp4";

export default function Header() {
  return (
    <header className="header-container">
      <video className="header-video" autoPlay muted loop>
        <source src={videoSrc} type="video/mp4" />
        Tu navegador no soporta la etiqueta de vídeo.
      </video>

      {/* Navbar con transparencia */}
      <nav className="nav-container">
        <div className="nav-content">
          <Link to="/" className="logo-container">
            <img src={logo} alt="Logo Master Tattoo - Pagina principal" />
          </Link>

          <ul className="nav-links">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/artistas">Artistas</Link></li>
            <li><Link to="/carrito">Carrito</Link></li>
            <li><Link to="/mi-cuenta">Mi cuenta</Link></li>
            <li><Link to="/registrar">Registrar Artista</Link></li>
            <li><Link to="/servicios">Servicios</Link></li>


            {/* 🔐 Nuevos enlaces para Cliente */}
            <li><Link to="/login-cliente">Login Cliente</Link></li>
            <li><Link to="/registrar-cliente">Registrar Cliente</Link></li>
          </ul>

          <Link to="/citas" className="cta-button">Agenda tu cita</Link>
        </div>
      </nav>

      {/* Contenido del header */}
      <section className="header-section">
        <h1>Master Tattoo <br /> En la piel como en el alma</h1>
      </section>
    </header>
  );
}

