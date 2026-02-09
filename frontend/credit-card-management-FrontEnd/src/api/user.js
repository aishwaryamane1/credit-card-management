import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/user';

export const updateProfile = async (data, token) => {
  return axios.put(`${API_BASE_URL}/profile`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const updatePassword = async (data, token) => {
  return axios.put(`${API_BASE_URL}/profile/password`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
