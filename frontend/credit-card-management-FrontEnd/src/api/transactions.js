import axios from 'axios';

const BASE_URL = 'http://localhost:8080';

export const getTransactionsByCard = (cardId, token) =>
  axios.get(`${BASE_URL}/cards/${cardId}/transactions`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const makeTransaction = (transaction, cardId, token) =>
  axios.post(`${BASE_URL}/transactions?cardId=${cardId}`, transaction, {
    headers: { Authorization: `Bearer ${token}` },
  });
