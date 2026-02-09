// import React, { useState } from 'react';
// import '../styles/Signup.css'
// import { loginUser } from '../api/auth';
// import { useNavigate } from 'react-router-dom';

// const Login = () => {
//   const [loginData, setLoginData] = useState({
//     username: '',
//     password: '',
//   });

//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setLoginData({ ...loginData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await loginUser(loginData);
//       localStorage.setItem('token', response.data.token);
//       navigate('/dashboard');
//     } catch (err) {
//       setError(err.response?.data || 'Login failed');
//     }
//   };

//   return (
//     <div className="container">
//       <form className="form" onSubmit={handleSubmit}>
//         <h2>Login</h2>
//         {error && <p className="error">{error}</p>}
//         <input
//           type="text"
//           name="username"
//           placeholder="Username"
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           onChange={handleChange}
//           required
//         />
//         <button type="submit">Login</button>
//         <p className="switch">
//           Don’t have an account? <a href="/register">Register here</a>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Login;



import React, { useState } from 'react';
import '../styles/Signup.css';
import { loginUser } from '../api/auth';
import { useNavigate } from 'react-router-dom';
import { getUserRole } from '../utils/auth';

const Login = () => {
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
  });

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await loginUser(loginData);
      localStorage.setItem('token', response.data.token);

      const role = getUserRole();
      if (role === 'ADMIN') {
        navigate('/admin/users');
      } else if (role === 'USER') {
        navigate('/dashboard');
      } else {
        navigate('/unauthorized');
      }
    } catch (err) {
      setError(err.response?.data || 'Login failed');
    }
  };

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        {error && <p className="error">{error}</p>}
        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
        <p className="switch">
          Don’t have an account? <a href="/register">Register here</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
