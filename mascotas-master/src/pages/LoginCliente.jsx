import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Message } from "primereact/message";
import { useNavigate } from "react-router-dom";
import { ClienteService } from "../services/ClienteService";
import "primereact/resources/primereact.min.css";
import "../styles/LoginForm.css";

function LoginCliente() {
  const [credenciales, setCredenciales] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const clienteService = new ClienteService();

  const handleChange = (e) => {
    setCredenciales({ ...credenciales, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const cliente = await clienteService.login(credenciales.email, credenciales.password);
      setSuccess(`Inicio de sesión exitoso. ¡Bienvenido, ${cliente.nombre}!`);
      setError("");
      console.log("Cliente autenticado:", cliente);
      // Puedes hacer navigate después de un pequeño delay o directamente
      setTimeout(() => {
        navigate("/clientes");
      }, 1000);
    } catch (err) {
      console.error("Error al iniciar sesión", err);
      setError(err.message || "Email o contraseña incorrectos");
      setSuccess("");
    }
  };

  return (
    <form className="p-fluid p-formgrid" onSubmit={handleLogin} style={{ maxWidth: "400px", margin: "2rem auto" }}>
      <h2 className="p-text-center">Login Cliente</h2>

      <div className="p-field">
        <label htmlFor="email">Correo electrónico</label>
        <span className="p-input-icon-left">
          <i className="pi pi-user" />
          <InputText
            id="email"
            name="email"
            type="email"
            value={credenciales.email}
            onChange={handleChange}
            required
          />
        </span>
      </div>

      <div className="p-field">
        <label htmlFor="password">Contraseña</label>
        <Password
          id="password"
          name="password"
          value={credenciales.password}
          onChange={handleChange}
          toggleMask
          feedback={false}
          required
        />
      </div>

      {error && <Message severity="error" text={error} style={{ marginBottom: "1rem" }} />}
      {success && <Message severity="success" text={success} style={{ marginBottom: "1rem" }} />}

      <Button label="Iniciar sesión" icon="pi pi-sign-in" type="submit" className="p-button-primary" />
    </form>
  );
}

export default LoginCliente;
