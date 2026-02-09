import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/cards';

export const getCards = (token) =>
  axios.get(API_BASE_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getCardById = (id, token) =>
  axios.get(`${API_BASE_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addCard = (card, token) =>
  axios.post(API_BASE_URL, card, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateCard = (id, card, token) =>
  axios.put(`${API_BASE_URL}/${id}`, card, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteCard = (id, token) =>
  axios.delete(`${API_BASE_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
