// src/components/basics/Usuarios.js

import { useEffect, useRef, useState } from 'react';
import { UsuarioService } from '../services/UsuarioService';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import 'primeicons/primeicons.css';
import 'primereact/resources/primereact.min.css';

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [nuevoUsuario, setNuevoUsuario] = useState({
    id: null,
    nombre: '',
    apellido: '',
    email: '',
    password: ''
  });
  const [editando, setEditando] = useState(false);
  const toast = useRef(null);
  const service = new UsuarioService();

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = () => {
    service.getAll().then(data => setUsuarios(data));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNuevoUsuario({ ...nuevoUsuario, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editando) {
        await service.update(nuevoUsuario);
        toast.current.show({ severity: 'info', summary: 'Actualizado', detail: 'Usuario actualizado.' });
      } else {
        await service.create(nuevoUsuario);
        toast.current.show({ severity: 'success', summary: 'Creado', detail: 'Usuario creado exitosamente.' });
      }

      setNuevoUsuario({ id: null, nombre: '', apellido: '', email: '', password: '' });
      setEditando(false);
      cargarUsuarios();
    } catch (error) {
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Ocurrió un error al guardar.' });
    }
  };

  const handleEditar = (usuario) => {
    setNuevoUsuario(usuario);
    setEditando(true);
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        await service.eliminar(id);
        toast.current.show({ severity: 'warn', summary: 'Eliminado', detail: 'Usuario eliminado correctamente.' });
        cargarUsuarios();
      } catch (error) {
        toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el usuario.' });
      }
    }
  };

  return (
    <div className="p-4">
      <Toast ref={toast} />
      <h2 className="mb-3">{editando ? 'Editar Usuario' : 'Crear Usuario'}</h2>

      <form onSubmit={handleSubmit} className="p-fluid grid formgrid">
        <div className="field col-12 md:col-3">
          <InputText
            name="nombre"
            value={nuevoUsuario.nombre}
            onChange={handleInputChange}
            placeholder="Nombre"
            required
          />
        </div>
        <div className="field col-12 md:col-3">
          <InputText
            name="apellido"
            value={nuevoUsuario.apellido}
            onChange={handleInputChange}
            placeholder="Apellido"
            required
          />
        </div>
        <div className="field col-12 md:col-4">
          <InputText
            type="email"
            name="email"
            value={nuevoUsuario.email}
            onChange={handleInputChange}
            placeholder="Email"
            required
          />
        </div>
        <div className="field col-12 md:col-4">
          <label htmlFor="password">Contraseña:</label>
          <InputText
            id="password"
            type="password"
            name="password"
            value={nuevoUsuario.password}
            onChange={handleInputChange}
            placeholder="Contraseña"
            required
          />
        </div>
        <div className="field col-12 md:col-2 flex align-items-center">
          <Button type="submit" label={editando ? 'Guardar' : 'Crear'} className="p-button-success mr-2" />
          {editando && (
            <Button
              type="button"
              label="Cancelar"
              className="p-button-secondary"
              onClick={() => {
                setNuevoUsuario({ id: null, nombre: '', apellido: '', email: '', password: '' });
                setEditando(false);
              }}
            />
          )}
        </div>
      </form>

      <table className="p-datatable table mt-4" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#eee' }}>
            <th style={{ padding: '10px' }}>Nombre</th>
            <th style={{ padding: '10px' }}>Apellido</th>
            <th style={{ padding: '10px' }}>Email</th>
            <th style={{ padding: '10px' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id || usuario.email}>
              <td style={{ padding: '10px' }}>{usuario.nombre}</td>
              <td style={{ padding: '10px' }}>{usuario.apellido}</td>
              <td style={{ padding: '10px' }}>{usuario.email}</td>
              <td style={{ padding: '10px' }}>
                <Button
                  icon="pi pi-pencil"
                  className="p-button-rounded p-button-text p-button-info mr-2"
                  onClick={() => handleEditar(usuario)}
                  tooltip="Editar"
                />
                <Button
                  icon="pi pi-trash"
                  className="p-button-rounded p-button-text p-button-danger"
                  onClick={() => handleEliminar(usuario.id)}
                  tooltip="Eliminar"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Usuarios;
