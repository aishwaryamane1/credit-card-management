import axios from 'axios';

const BASE_URL = 'http://localhost:8080/notifications';

export const sendTestEmail = (to, token) =>
  axios.post(`${BASE_URL}/test?to=${to}`, {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
