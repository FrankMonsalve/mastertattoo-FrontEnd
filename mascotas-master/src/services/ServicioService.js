// ServicioService.js

import axios from 'axios';

const API_URL = 'http://localhost:8080/servicios';
//const API_URL = 'https://mastertattoo-backend-1.onrender.com/servicios';

const getAllServicios = () => axios.get(API_URL);
const getServicioById = (id) => axios.get(`${API_URL}/${id}`);
const createServicio = (data) => axios.post(API_URL, data);
const updateServicio = (id, data) => axios.put(`${API_URL}/${id}`, data);
const deleteServicio = (id) => axios.delete(`${API_URL}/${id}`);

export default {
  getAllServicios,
  getServicioById,
  createServicio,
  updateServicio,
  deleteServicio,
};
