import React, { useState } from 'react';
import { sendTestEmail } from '../api/notifications';
import '../styles/SendNotification.css';

const SendNotification = () => {
  const token = localStorage.getItem('token');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendTestEmail(email, token);
      setMessage('Test email sent successfully!');
    } catch (err) {
      setMessage(err.response?.data || 'Failed to send email');
    }
  };

  return (
    <div className="notification-container">
      <h2>Send Test Notification</h2>
      {message && <p className="notification-message">{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Recipient Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Send Email</button>
      </form>
    </div>
  );
};

export default SendNotification;
