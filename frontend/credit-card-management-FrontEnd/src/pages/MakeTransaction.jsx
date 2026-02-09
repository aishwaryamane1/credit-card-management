import React, { useState, useEffect } from 'react';
import { getCards } from '../api/cards';
import { makeTransaction } from '../api/transactions';
import '../styles/MakeTransaction.css';

const MakeTransaction = () => {
  const token = localStorage.getItem('token');
  const [cards, setCards] = useState([]);
  const [formData, setFormData] = useState({
    cardId: '',
    amount: '',
    description: '',
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const response = await getCards(token);
        setCards(response.data);
      } catch (err) {
        console.error('Error fetching cards:', err);
      }
    };

    fetchCards();
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { cardId, amount, description } = formData;
      await makeTransaction({ amount, description }, cardId, token);
      setMessage('Transaction successful!');
      setFormData({ cardId: '', amount: '', description: '' });
    } catch (err) {
      setMessage(err.response?.data || 'Transaction failed');
    }
  };

  return (
    <div className="transaction-form-container">
      <h2>Make a Transaction</h2>
      {message && <p className="transaction-message">{message}</p>}
      <form onSubmit={handleSubmit}>
        <select
          name="cardId"
          value={formData.cardId}
          onChange={handleChange}
          required
        >
          <option value="">Select Card</option>
          {cards.map((card) => (
            <option key={card.id} value={card.id}>
              {card.cardHolderName} - **** {card.cardNumber.slice(-4)}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={formData.amount}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Transaction</button>
      </form>
    </div>
  );
};

export default MakeTransaction;
