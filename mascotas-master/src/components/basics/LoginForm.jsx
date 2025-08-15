import { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';
import 'primereact/resources/primereact.min.css';
import "../../styles/LoginForm.css"

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:8080/artista/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Credenciales incorrectas');
      }

      const data = await response.json();
      setSuccess(`Inicio de sesión exitoso. ¡Bienvenido, ${data.nombre}!`);
      setError('');
    } catch (err) {
      setError(err.message);
      setSuccess('');
    }
  };

  return (
    <form className="p-fluid p-formgrid" onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '2rem auto' }}>
      <h2 className="p-text-center">Iniciar sesión</h2>

      <div className="p-field">
        <label htmlFor="email">Correo electrónico</label>
        <span className="p-input-icon-left">
          <i className="pi pi-user" />
          <InputText 
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </span>
      </div>

      <div className="p-field">
        <label htmlFor="password">Contraseña</label>
        <Password 
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          toggleMask
          feedback={false}
          required
        />
      </div>

      {error && <Message severity="error" text={error} style={{ marginBottom: '1rem' }} />}
      {success && <Message severity="success" text={success} style={{ marginBottom: '1rem' }} />}

      <Button label="Iniciar sesión" icon="pi pi-sign-in" type="submit" className="p-button-primary" />
    </form>
  );
};

export default LoginForm;
