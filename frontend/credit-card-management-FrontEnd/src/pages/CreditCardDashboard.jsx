import React, { useEffect, useState, useCallback } from 'react';
import { getCards, deleteCard } from '../api/cards';
import CreditCardForm from './CreditCardForm';
import '../styles/CreditCardDashboard.css';

const CreditCardDashboard = () => {
  const token = localStorage.getItem('token');
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchCards = useCallback(async () => {
    try {
      const response = await getCards(token);
      setCards(response.data);
    } catch (err) {
      console.error('Error fetching cards:', err);
    }
  }, [token]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this card?')) {
      await deleteCard(id, token);
      fetchCards();
    }
  };

  const handleEdit = (card) => {
    setSelectedCard(card);
    setShowForm(true);
  };

  const handleAdd = () => {
    setSelectedCard(null);
    setShowForm(true);
  };

  useEffect(() => {
    fetchCards();
  }, [fetchCards]);

  return (
    <div className="dashboard-container">
      <h2>Your Credit Cards</h2>
      <button className="add-btn" onClick={handleAdd}>+ Add New Card</button>

      <div className="card-grid">
        {cards.map((card) => (
          <div key={card.id} className="card-box">
            <h3>{card.cardHolderName}</h3>
            <p><strong>Card Number:</strong> **** **** **** {card.cardNumber.slice(-4)}</p>
            <p><strong>Expiry:</strong> {card.expiryDate}</p>
            <p><strong>Limit:</strong> ₹{card.creditLimit}</p>
            <p><strong>Balance:</strong> ₹{card.balance}</p>
            <div className="card-actions">
              <button onClick={() => handleEdit(card)}>Edit</button>
              <button onClick={() => handleDelete(card.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <CreditCardForm
          card={selectedCard}
          onClose={() => {
            setShowForm(false);
            fetchCards();
          }}
        />
      )}
    </div>
  );
};

export default CreditCardDashboard;
