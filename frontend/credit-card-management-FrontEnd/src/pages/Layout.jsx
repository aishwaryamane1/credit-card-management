// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { getUserRole, isAuthenticated } from '../utils/auth';
// import '../styles/Layout.css'; 

// const Layout = ({ children }) => {
//   const navigate = useNavigate();
//   const role = getUserRole();

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     navigate('/login');
//   };

//   return (
//     <div className="layout">
//       <header className="header">
//         <h1>Credit Card Manager</h1>
//          <nav>
//      {isAuthenticated() && (
//       <>
//       <Link to="/dashboard">Cards</Link>
//       <Link to="/summary">Dashboard</Link>
//       <Link to="/make-transaction">Make Transaction</Link>
//       <Link to="/make-payment">Make Payment</Link>
//       <Link to="/transaction-history">Transaction History</Link>
//       <Link to="/profile">Profile</Link>
//       {role === 'ADMIN' && (
//         <>
//           <Link to="/admin/users">Users</Link>
//           <Link to="/admin/transactions">Transactions</Link>
//           <Link to="/notifications">Notifications</Link>
//         </>
//       )}
//       <button onClick={handleLogout}>Logout</button>
//       </>
//    )}
//     {!isAuthenticated() && (
//     <>
//       <Link to="/login">Login</Link>
//       <Link to="/register">Register</Link>
//     </>
//    )}
// </nav>

//       </header>

//       <main className="main-content">{children}</main>

//       <footer className="footer">
//         <p>&copy; {new Date().getFullYear()} Credit Card Management App</p>
//       </footer>
//     </div>
//   );
// };

// export default Layout;


import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUserRole, isAuthenticated } from '../utils/auth';
import '../styles/Layout.css';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const role = getUserRole();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="layout">
      <header className="header">
        <h1>Credit Card Manager</h1>
        <nav>
          {isAuthenticated() && (
            <>
              {role === 'USER' && (
                <>
                  <Link to="/dashboard">Cards</Link>
                  <Link to="/summary">Dashboard</Link>
                  <Link to="/make-transaction">Make Transaction</Link>
                  <Link to="/make-payment">Make Payment</Link>
                  <Link to="/transaction-history">Transaction History</Link>
                  <Link to="/profile">Profile</Link>
                  <button onClick={handleLogout}>Logout</button>
                </>
              )}
              {role === 'ADMIN' && (
                <>
                  <Link to="/admin/users">Users</Link>
                  <Link to="/admin/transactions">Transactions</Link>
                  <Link to="/notifications">Notifications</Link>
                  <Link to="/profile">Profile</Link>
                  <button onClick={handleLogout}>Logout</button>
                </>
              )}
            </>
          )}
          {!isAuthenticated() && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </header>

      <main className="main-content">{children}</main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Credit Card Management App</p>
      </footer>
    </div>
  );
};

export default Layout;
