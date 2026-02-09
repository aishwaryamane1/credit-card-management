import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/auth'; // Update if different

export const registerUser = async (userData) => {
  return axios.post(`${API_BASE_URL}/register`, userData);
};

export const loginUser = async (loginData) => {
  return axios.post(`${API_BASE_URL}/login`, loginData);
};

export const logoutUser = () => {
  localStorage.removeItem('token');
};
