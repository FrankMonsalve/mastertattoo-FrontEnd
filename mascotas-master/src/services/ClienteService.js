import axios from "axios";

export class ClienteService {
  constructor() {
    //this.baseUrl = "http://localhost:8080/cliente";
    this.baseUrl = "https://mastertattoo-backend-1.onrender.com/cliente";
  }

  async getAll() {
    const response = await axios.get(`${this.baseUrl}/mostrar`);
    return response.data;
  }

  async create(cliente) {
    const response = await axios.post(`${this.baseUrl}/nuevo`, cliente);
    return response.data;
  }

  async update(cliente) {
    const response = await axios.put(`${this.baseUrl}/modificar`, cliente);
    return response.data;
  }

  async eliminar(id) {
    const response = await axios.delete(`${this.baseUrl}/${id}`);
    return response.data;
  }

  async login(email, password) {
    try {
      const response = await axios.post(`${this.baseUrl}/login`, { email, password });
      return response.data;
    } catch (error) {
      console.error("Error en el login del cliente:", error);
      throw new Error("Email o contraseña incorrectos");
    }
  }
}
