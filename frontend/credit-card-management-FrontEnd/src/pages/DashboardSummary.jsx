import React, { useEffect, useState } from 'react';
import { getCards } from '../api/cards';
import { getTransactionsByCard } from '../api/transactions';
import '../styles/DashboardSummary.css'; 

const DashboardSummary = () => {
  const token = localStorage.getItem('token');
  const [cards, setCards] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const cardRes = await getCards(token);
        setCards(cardRes.data);

        const allTxns = [];
        for (const card of cardRes.data) {
          const txnRes = await getTransactionsByCard(card.id, token);
          allTxns.push(...txnRes.data);
        }

        const sorted = allTxns.sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate));
        setRecentTransactions(sorted.slice(0, 5));
      } catch (err) {
        console.error('Error loading dashboard summary:', err);
      }
    };

    fetchSummary();
  }, [token]);

  const totalLimit = cards.reduce((sum, c) => sum + parseFloat(c.creditLimit), 0);
  const totalBalance = cards.reduce((sum, c) => sum + parseFloat(c.balance), 0);

  return (
    <div className="dashboard-summary">
      <h2>Dashboard Summary</h2>
      <div className="summary-cards">
        <div className="summary-box">
          <h3>Total Credit Limit</h3>
          <p>₹{totalLimit.toFixed(2)}</p>
        </div>
        <div className="summary-box">
          <h3>Total Balance</h3>
          <p>₹{totalBalance.toFixed(2)}</p>
        </div>
      </div>

      <h3>Recent Transactions</h3>
      <table className="summary-table">
        <thead>
          <tr>
            <th>Amount</th>
            <th>Description</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {recentTransactions.map((txn) => (
            <tr key={txn.id}>
              <td>₹{txn.amount}</td>
              <td>{txn.description}</td>
              <td>{new Date(txn.transactionDate).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DashboardSummary;
