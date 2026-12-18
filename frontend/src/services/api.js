import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api/employees';
const request = async (promise) => {
  try { return (await promise).data; } catch (error) {
    const message = error.response?.data?.message || error.message || 'Request failed';
    throw new Error(message);
  }
};
export const getEmployees = () => request(axios.get(API_URL));
export const createEmployee = (employee) => request(axios.post(API_URL, employee));
export const updateEmployee = (id, employee) => request(axios.put(`${API_URL}/${id}`, employee));
export const deleteEmployee = (id) => request(axios.delete(`${API_URL}/${id}`));
