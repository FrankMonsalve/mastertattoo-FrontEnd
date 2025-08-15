import React, { useEffect, useState } from 'react';
import servicioService from '../../services/ServicioService'; 

import { Toast } from 'primereact/toast';

export default function ServiciosList() {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [nuevoServicio, setNuevoServicio] = useState({
    nombre: '',
    descripcion: '',
    precio: 0,
  });

  const [crearLoading, setCrearLoading] = useState(false);

  const toast = useRef(null);

  useEffect(() => {
    servicioService.getAllServicios()
      .then(response => {
        setServicios(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Error cargando servicios');
        setLoading(false);
      });
  }, []);

  const handleCrearServicio = async () => {
    if (!nuevoServicio.nombre.trim()) {
      toast.current.show({severity:'warn', summary:'Atención', detail:'El nombre es obligatorio', life: 3000});
      return;
    }
    setCrearLoading(true);
    try {
      const response = await servicioService.createServicio(nuevoServicio);
      setServicios(prev => [...prev, response.data]);
      setNuevoServicio({ nombre: '', descripcion: '', precio: 0 });
      toast.current.show({severity:'success', summary:'Éxito', detail:'Servicio creado', life: 3000});
    } catch (e) {
      toast.current.show({severity:'error', summary:'Error', detail:'Error creando servicio', life: 3000});
    } finally {
      setCrearLoading(false);
    }
  };

  // También podrías agregar eliminación con confirmación...

  if (loading) return <div>Cargando servicios...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <Toast ref={toast} />
      <h2>Servicios</h2>
      <ul>
        {servicios.map(s => (
          <li key={s.id}>
            {s.nombre} - {s.descripcion} - ${s.precio}
            {/* Puedes agregar botón para eliminar con confirmación aquí */}
          </li>
        ))}
      </ul>

      <h3>Crear Servicio</h3>
      <input
        type="text"
        placeholder="Nombre"
        value={nuevoServicio.nombre}
        onChange={e => setNuevoServicio({...nuevoServicio, nombre: e.target.value})}
      />
      <input
        type="text"
        placeholder="Descripción"
        value={nuevoServicio.descripcion}
        onChange={e => setNuevoServicio({...nuevoServicio, descripcion: e.target.value})}
      />
      <input
        type="number"
        placeholder="Precio"
        value={nuevoServicio.precio}
        onChange={e => setNuevoServicio({...nuevoServicio, precio: parseFloat(e.target.value) || 0})}
      />
      <button onClick={handleCrearServicio} disabled={crearLoading}>
        {crearLoading ? 'Creando...' : 'Crear'}
      </button>
    </div>
  );
}
