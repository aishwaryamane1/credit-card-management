import React, { useEffect, useState } from 'react';
import { getCards } from '../api/cards';
import { getTransactionsByCard } from '../api/transactions';
import '../styles/TransactionHistory.css';

const TransactionHistory = () => {
  const token = localStorage.getItem('token');
  const [cards, setCards] = useState([]);
  const [selectedCardId, setSelectedCardId] = useState('');
  const [transactions, setTransactions] = useState([]);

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

  const handleCardChange = async (e) => {
    const cardId = e.target.value;
    setSelectedCardId(cardId);
    if (cardId) {
      try {
        const response = await getTransactionsByCard(cardId, token);
        setTransactions(response.data);
      } catch (err) {
        console.error('Error fetching transactions:', err);
      }
    } else {
      setTransactions([]);
    }
  };

  return (
    <div className="transaction-history-container">
      <h2>Transaction History</h2>
      <select value={selectedCardId} onChange={handleCardChange}>
        <option value="">Select a Card</option>
        {cards.map((card) => (
          <option key={card.id} value={card.id}>
            {card.cardHolderName} - **** {card.cardNumber.slice(-4)}
          </option>
        ))}
      </select>

      {transactions.length > 0 ? (
        <table className="transaction-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Amount (₹)</th>
              <th>Description</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((txn) => (
              <tr key={txn.id}>
                <td>{txn.id}</td>
                <td>{txn.amount}</td>
                <td>{txn.description}</td>
                <td>{new Date(txn.transactionDate).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        selectedCardId && <p>No transactions found for this card.</p>
      )}
    </div>
  );
};

export default TransactionHistory;
