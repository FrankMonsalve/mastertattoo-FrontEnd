import axios from 'axios';

export class ArtistaService {
  constructor() {
    //antes
    //this.baseUrl = 'http://localhost:8080/artista';
    // Ahora, apunta al backend en Render:
    this.baseUrl = 'https://mastertattoo-backend-1.onrender.com/artista';
  }

  // Obtener todos los artistas
  async getAll() {
    try {
      const response = await axios.get(`${this.baseUrl}/mostrar`);
      return response.data;
    } catch (error) {
      console.error("Error al obtener los artistas:", error);
      throw new Error('No se pudo obtener la lista de artistas');
    }
  }

  // Crear un nuevo artista
  async create(artista) {
    try {
      const response = await axios.post(`${this.baseUrl}/nuevo`, artista);
      return response.data;
    } catch (error) {
      console.error("Error al crear el artista:", error);
      if (error.response) {
        // Error del servidor
        console.error('Error en la respuesta del servidor:', error.response.data);
        throw new Error(`Error del servidor: ${error.response.data || error.message}`);
      } else {
        // Otro tipo de error (por ejemplo, no hay conexión)
        console.error('Error desconocido:', error.message);
        throw new Error('Hubo un error al conectar con el servidor');
      }
    }
  }

  // Eliminar un artista por su ID
  async eliminar(id) {
    try {
      const response = await axios.delete(`${this.baseUrl}/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error al eliminar el artista:", error);
      throw new Error('No se pudo eliminar el artista');
    }
  }
  

  // Actualizar un artista existente
  async update(artista) {
    try {
      const response = await axios.put(`${this.baseUrl}/modificar`, artista);
      return response.data;
    } catch (error) {
      console.error("Error al actualizar el artista:", error);
      throw new Error('No se pudo actualizar el artista');
    }
  }
}
