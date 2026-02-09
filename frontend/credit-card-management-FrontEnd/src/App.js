// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Login from './pages/Login.jsx';
// import Register from './pages/Register.jsx';
// import UserProfile from './pages/UserProfile.jsx';

// function App() {
//   return (
    
//       <Router>
//        <Routes>
//         <Route path="/" element={<Navigate to="/login" />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/dashboard" element={<UserProfile />} />
//        </Routes>
//       </Router>
    
//   );
// }

// export default App;


import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import UserProfile from './pages/UserProfile.jsx';
import CreditCardDashboard from './pages/CreditCardDashboard.jsx';
import AdminUserList from './pages/AdminUserList.jsx';
import AdminTransactionList from './pages/AdminTransactionList.jsx';
import MakeTransaction from './pages/MakeTransaction.jsx';
import DashboardSummary from './pages/DashboardSummary.jsx';
import SendNotification from './pages/SendNotification.jsx';
import MakePayment from './pages/MakePayment.jsx';
import Unauthorized from './pages/Unauthorized.jsx';
import ProtectedRoute from './pages/ProtectedRoute.jsx';
import Layout from './pages/Layout.jsx';
import TransactionHistory from './pages/TransactionHistory.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected User Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={['USER']}>
            <Layout><CreditCardDashboard /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute allowedRoles={['USER', 'ADMIN']}>
            <Layout><UserProfile /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/make-transaction" element={
          <ProtectedRoute allowedRoles={['USER']}>
            <Layout><MakeTransaction /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/make-payment" element={
          <ProtectedRoute allowedRoles={['USER']}>
            <Layout><MakePayment /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/transaction-history" element={
          <ProtectedRoute allowedRoles={['USER']}>
            <Layout><TransactionHistory /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/summary" element={
          <ProtectedRoute allowedRoles={['USER']}>
            <Layout><DashboardSummary /></Layout>
          </ProtectedRoute>
        } />


        {/* Protected Admin Routes */}
        <Route path="/admin/users" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <Layout><AdminUserList /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/admin/transactions" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <Layout><AdminTransactionList /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/notifications" element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <Layout><SendNotification /></Layout>
          </ProtectedRoute>
        } />

        {/* Unauthorized Access */}
        <Route path="/unauthorized" element={<Layout><Unauthorized /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;
