import React, { useState, useEffect } from 'react';
import { addCard, updateCard } from '../api/cards';
import '../styles/CreditCardForm.css';

const CreditCardForm = ({ card, onClose }) => {
  const token = localStorage.getItem('token');

  const [formData, setFormData] = useState({
    cardNumber: '',
    cardHolderName: '',
    expiryDate: '',
    creditLimit: '',
    balance: '',
  });

  useEffect(() => {
    if (card) {
      setFormData({
        cardNumber: card.cardNumber,
        cardHolderName: card.cardHolderName,
        expiryDate: card.expiryDate,
        creditLimit: card.creditLimit,
        balance: card.balance,
      });
    }
  }, [card]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (card) {
        await updateCard(card.id, formData, token);
      } else {
        await addCard(formData, token);
      }
      onClose();
    } catch (err) {
      console.error('Error saving card:', err);
    }
  };

  return (
    <div className="form-container">
      <h3>{card ? 'Edit Card' : 'Add New Card'}</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="cardNumber"
          placeholder="Card Number"
          value={formData.cardNumber}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="cardHolderName"
          placeholder="Card Holder Name"
          value={formData.cardHolderName}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="expiryDate"
          placeholder="Expiry Date"
          value={formData.expiryDate}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="creditLimit"
          placeholder="Credit Limit"
          value={formData.creditLimit}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="balance"
          placeholder="Balance"
          value={formData.balance}
          onChange={handleChange}
          required
        />
        <div className="form-actions">
          <button type="submit">{card ? 'Update' : 'Add'}</button>
          <button type="button" onClick={onClose} className="cancel-btn">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default CreditCardForm;
