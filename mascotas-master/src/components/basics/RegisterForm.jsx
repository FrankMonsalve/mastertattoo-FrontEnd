import { useRef } from 'react';
import { ArtistaService } from "../../services/ArtistaService.js";
import FormularioArtista from "../basics/FormularioArtista.jsx";
import { Toast } from 'primereact/toast';

function RegisterForm() {
  const artistaService = new ArtistaService();
  const toast = useRef(null);

  const agregarArtista = async (nuevoArtista) => {
    try {
      await artistaService.create(nuevoArtista);
      toast.current.show({ severity: 'success', summary: 'Registrado', detail: 'Artista creado exitosamente.' });
    } catch (error) {
      console.error("Error al registrar artista:", error);
      toast.current.show({ severity: 'error', summary: 'Error', detail: 'No se pudo registrar el artista.' });
    }
  };

  return (
    <section>
      <Toast ref={toast} />
      <h2>Registrarse</h2>

      <FormularioArtista
        onNuevoArtista={agregarArtista}
      />
    </section>
  );
}

export default RegisterForm;
