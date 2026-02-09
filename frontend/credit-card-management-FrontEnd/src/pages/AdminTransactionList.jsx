import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/AdminTransactionList.css';

const AdminTransactionList = () => {
  const token = localStorage.getItem('token');
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axios.get('http://localhost:8080/admin/transactions', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTransactions(response.data);
      } catch (err) {
        console.error('Error fetching transactions:', err);
      }
    };

    fetchTransactions();
  }, [token]);

  return (
    <div className="admin-transaction-container">
      <h2>All Transactions</h2>
      <table className="transaction-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Amount (₹)</th>
            <th>Description</th>
            <th>Date</th>
            <th>User</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => (
            <tr key={txn.id}>
              <td>{txn.id}</td>
              <td>{txn.amount}</td>
              <td>{txn.description}</td>
              <td>{new Date(txn.transactionDate).toLocaleString()}</td>
              <td>{txn.user?.username || 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTransactionList;

