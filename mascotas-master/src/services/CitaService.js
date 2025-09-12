import axios from "axios";

export class CitaService {
  constructor() {
    //this.baseUrl = "http://localhost:8080/citas";
    // Ahora:
    this.baseUrl = "https://mastertattoo-backend-1.onrender.com/citas";
  }

  getAll() {
    return axios.get(this.baseUrl).then(res => res.data);
  }

  getById(id) {
    return axios.get(`${this.baseUrl}/${id}`).then(res => res.data);
  }

  create(cita) {
    return axios.post(this.baseUrl, cita).then(res => res.data);
  }

  update(id, cita) {
    return axios.put(`${this.baseUrl}/${id}`, cita).then(res => res.data);
  }

  delete(id) {
    return axios.delete(`${this.baseUrl}/${id}`).then(res => res.data);
  }
}
