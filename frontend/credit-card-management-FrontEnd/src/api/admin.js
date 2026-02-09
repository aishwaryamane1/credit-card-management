import axios from 'axios';

const BASE_URL = 'http://localhost:8080/admin';

export const fetchAllUsers = (token) =>
  axios.get(`${BASE_URL}/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const fetchAllTransactions = (token) =>
  axios.get(`${BASE_URL}/transactions`, {
    headers: { Authorization: `Bearer ${token}` },
  });
