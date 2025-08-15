import React, { useState, useEffect, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Toast } from 'primereact/toast';
import { ClienteService } from '../../services/ClienteService';

function FormularioCliente({ onNuevoCliente, clienteEnEdicion, onGuardarEdicion }) {
  const [formData, setFormData] = useState({ nombre: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const toast = useRef(null);

  const clienteService = new ClienteService();

  useEffect(() => {
    if (clienteEnEdicion) {
      setFormData({
        id_cliente: clienteEnEdicion.id_cliente,
        nombre: clienteEnEdicion.nombre,
        email: clienteEnEdicion.email,
        password: clienteEnEdicion.password || ''
      });
    } else {
      setFormData({ nombre: '', email: '', password: '' });
    }
  }, [clienteEnEdicion]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const validarEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validarEmail(formData.email)) {
      toast.current.show({ severity: 'warn', summary: 'Email inválido', detail: 'Por favor ingresa un email válido.', life: 3000 });
      return;
    }

    if (!formData.password.trim()) {
      toast.current.show({ severity: 'warn', summary: 'Contraseña requerida', detail: 'La contraseña es obligatoria.', life: 3000 });
      return;
    }

    setLoading(true);
    try {
      if (formData.id_cliente) {
        const actualizado = await clienteService.update(formData.id_cliente, formData);
        onGuardarEdicion(actualizado);
        toast.current.show({ severity: 'success', summary: 'Actualizado', detail: 'Cliente actualizado con éxito', life: 3000 });
      } else {
        const nuevo = await clienteService.create(formData);
        onNuevoCliente(nuevo);
        toast.current.show({ severity: 'success', summary: 'Creado', detail: 'Cliente creado con éxito', life: 3000 });
      }
      setFormData({ nombre: '', email: '', password: '' });
    } catch (error) {
      console.error('Error al guardar cliente:', error);
      const msg = error.response?.data?.message || 'Hubo un error al guardar el cliente.';
      toast.current.show({ severity: 'error', summary: 'Error', detail: msg, life: 4000 });
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = () => {
    setFormData({ nombre: '', email: '', password: '' });
    onGuardarEdicion(null);
  };

  return (
    <Card title={formData.id_cliente ? 'Editar Cliente' : 'Registrar Cliente'} className="mb-4">
      <Toast ref={toast} />
      <form onSubmit={handleSubmit} className="p-fluid grid formgrid">
        <div className="field col-12 md:col-4">
          <label htmlFor="nombre">Nombre</label>
          <InputText id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required />
        </div>
        <div className="field col-12 md:col-4">
          <label htmlFor="email">Email</label>
          <InputText id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="field col-12 md:col-4">
          <label htmlFor="password">Contraseña</label>
          <InputText id="password" name="password" value={formData.password} onChange={handleChange} required type="password" />
        </div>

        <div className="col-12 flex gap-2 mt-3">
          <Button
            type="submit"
            label={formData.id_cliente ? 'Guardar Cambios' : 'Agregar Cliente'}
            icon={formData.id_cliente ? 'pi pi-check' : 'pi pi-plus'}
            className={formData.id_cliente ? 'p-button-warning' : 'p-button-success'}
            loading={loading}
          />
          {clienteEnEdicion && (
            <Button
              label="Cancelar"
              className="p-button-secondary"
              icon="pi pi-times"
              type="button"
              onClick={handleCancelar}
              disabled={loading}
            />
          )}
        </div>
      </form>
    </Card>
  );
}

export default FormularioCliente;
