// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import '../styles/AdminUserList.css'; 

// const AdminUserList = () => {
//   const token = localStorage.getItem('token');
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const response = await axios.get('http://localhost:8080/admin/users', {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setUsers(response.data);
//       } catch (err) {
//         console.error('Error fetching users:', err);
//       }
//     };

//     fetchUsers();
//   }, [token]);

//   return (
//     <div className="admin-user-container">
//       <h2>All Registered Users</h2>
//       <table className="user-table">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Username</th>
//             <th>Email</th>
//             <th>Role</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user) => (
//             <tr key={user.id}>
//               <td>{user.id}</td>
//               <td>{user.username}</td>
//               <td>{user.email}</td>
//               <td>{user.role}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

//  export default AdminUserList;

import React, { useEffect, useState } from 'react';
import { fetchAllUsers } from '../api/admin';
import '../styles/AdminUserList.css';

const AdminUserList = () => {
  const token = localStorage.getItem('token');
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await fetchAllUsers(token);
        setUsers(response.data);
      } catch (err) {
  console.error('Error fetching users:', err.response?.status, err.response?.data || err.message);
      }
};

    loadUsers();
  }, [token]);

  return (
    <div className="admin-user-container">
      <h2>All Registered Users</h2>
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUserList;
