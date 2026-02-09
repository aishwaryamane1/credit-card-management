import axios from 'axios';

const BASE_URL = 'http://localhost:8080/payments';

export const makePayment = (paymentData, token) =>
  axios.post(BASE_URL, paymentData, {
    headers: { Authorization: `Bearer ${token}` },
  });
