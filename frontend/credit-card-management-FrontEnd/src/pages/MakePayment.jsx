// import React, { useState } from 'react';
// import { makePayment } from '../api/payments';
// import './MakePayment.css';

// const MakePayment = ({ cardId, onSuccess }) => {
//   const token = localStorage.getItem('token');
//   const [amount, setAmount] = useState('');
//   const [message, setMessage] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await makePayment({ creditCardId: cardId, amount }, token);
//       setMessage('Payment successful!');
//       setAmount('');
//       if (onSuccess) onSuccess();
//     } catch (err) {
//       setMessage(err.response?.data || 'Payment failed');
//     }
//   };

//   return (
//     <div className="payment-form">
//       <h3>Make a Payment</h3>
//       {message && <p className="message">{message}</p>}
//       <form onSubmit={handleSubmit}>
//         <input
//           type="number"
//           placeholder="Enter amount"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//           required
//         />
//         <button type="submit">Pay</button>
//       </form>
//     </div>
//   );
// };

// export default MakePayment;


import React, { useState, useEffect } from 'react';
import { getCards } from '../api/cards';
import { makePayment } from '../api/payments';
import '../styles/MakePayment.css';

const MakePayment = () => {
  const token = localStorage.getItem('token');
  const [cards, setCards] = useState([]);
  const [paymentData, setPaymentData] = useState({
    creditCardId: '',
    amount: '',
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
    setPaymentData({ ...paymentData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await makePayment(paymentData, token);
      setMessage('Payment successful!');
      setPaymentData({ creditCardId: '', amount: '' });
    } catch (err) {
      setMessage(err.response?.data || 'Payment failed');
    }
  };

  return (
    <div className="payment-container">
      <h2>Make a Payment</h2>
      {message && <p className="payment-message">{message}</p>}
      <form onSubmit={handleSubmit}>
        <select
          name="creditCardId"
          value={paymentData.creditCardId}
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
          placeholder="Enter amount"
          value={paymentData.amount}
          onChange={handleChange}
          required
        />

        <button type="submit">Pay Now</button>
      </form>
    </div>
  );
};

export default MakePayment;
