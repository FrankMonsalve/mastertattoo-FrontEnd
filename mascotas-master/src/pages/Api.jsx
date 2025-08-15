//este es el App.jsx se cambio a este nombre
import { useEffect, useState, useRef } from 'react';
import { ArtistaService } from "../services/ArtistaService";
import FormularioArtista from '../components/basics/FormularioArtista';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog'; // Importación del Dialog para confirmación
import '../styles/TablaArtista.css';

function Api() {
  const [artistas, setArtistas] = useState([]);
  const [artistaEnEdicion, setArtistaEnEdicion] = useState(null);
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false); // Estado para mostrar el diálogo
  const [artistaAEliminar, setArtistaAEliminar] = useState(null); // Artista a eliminar
  const artistaService = new ArtistaService();
  const toast = useRef(null);

  useEffect(() => {
    const fetchArtistas = async () => {
      try {
        const data = await artistaService.getAll();
        setArtistas(data);
      } catch (error) {
        console.error("Error al traer los artistas:", error);
        toast.current.show({ severity: 'error', summary: 'Error', detail: 'Hubo un problema al cargar los artistas' });
      }
    };
    fetchArtistas();
  }, []);

  const agregarArtista = (nuevo) => {
    setArtistas(prev => [...prev, nuevo]);
    toast.current.show({ severity: 'success', summary: 'Éxito', detail: `Artista ${nuevo.nombre} agregado` });
  };

  const eliminarArtista = async () => {
    try {
      const resultado = await artistaService.eliminar(artistaAEliminar.id_artista);
      if (resultado) {
        setArtistas(prev => prev.filter(a => a.id_artista !== artistaAEliminar.id_artista));
        toast.current.show({ severity: 'warn', summary: 'Eliminado', detail: `Artista ${artistaAEliminar.nombre} eliminado` });
      } else {
        toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el artista' });
      }
    } catch (error) {
      console.error("Error al eliminar el artista:", error);
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'Hubo un problema al eliminar el artista' });
    }
    setMostrarConfirmacion(false); // Cerrar el diálogo
  };

  const confirmarEliminacion = (rowData) => {
    setArtistaAEliminar(rowData);
    setMostrarConfirmacion(true); // Mostrar el diálogo
  };

  const cancelarEliminacion = () => {
    setMostrarConfirmacion(false); // Cerrar el diálogo sin eliminar
  };

  const editarArtista = (rowData) => {
    setArtistaEnEdicion(rowData); // Cargamos el artista al formulario
  };

  const guardarEdicion = (artistaEditado) => {
    if (!artistaEditado) {
      setArtistaEnEdicion(null);
      return;
    }

    setArtistas(prev =>
      prev.map(a => (a.id_artista === artistaEditado.id_artista ? artistaEditado : a))
    );
    setArtistaEnEdicion(null);
    toast.current.show({ severity: 'info', summary: 'Actualizado', detail: 'Artista modificado correctamente' });
  };

  const accionesTemplate = (rowData) => (
    <div className="flex gap-2">
      <Button icon="pi pi-pencil" className="p-button-text p-button-sm" onClick={() => editarArtista(rowData)} />
      <Button icon="pi pi-trash" className="p-button-text p-button-sm p-button-danger" onClick={() => confirmarEliminacion(rowData)} />
    </div>
  );

  return (
    <div className="tabla-artistas-container">
      <Toast ref={toast} />
      <h2>Lista de Artistas</h2>

      <FormularioArtista
        onNuevoArtista={agregarArtista}
        artistaEnEdicion={artistaEnEdicion}
        onGuardarEdicion={guardarEdicion}
      />

      <DataTable value={artistas} paginator rows={5} responsiveLayout="scroll" className="p-mt-4" sortField="nombre" sortOrder={1}>
        <Column field="nombre" header="Nombre" sortable />
        <Column field="apellido" header="Apellido" sortable />
        <Column field="email" header="Email" />
        <Column header="Acciones" body={accionesTemplate} style={{ width: '150px' }} />
      </DataTable>

      {/* Dialogo de Confirmación de Eliminación */}
      <Dialog
        visible={mostrarConfirmacion}
        style={{ width: '450px' }}
        header="Confirmación"
        modal
        footer={
          <div>
            <Button label="Cancelar" icon="pi pi-times" onClick={cancelarEliminacion} className="p-button-text" />
            <Button label="Eliminar" icon="pi pi-check" onClick={eliminarArtista} className="p-button-danger" />
          </div>
        }
        onHide={cancelarEliminacion}
      >
        <p>¿Estás seguro de eliminar a {artistaAEliminar?.nombre}?</p>
      </Dialog>
    </div>
  );
}

export default Api;
