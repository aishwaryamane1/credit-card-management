// import React, { useState } from 'react';
// import { updateProfile, updatePassword } from '../api/user';
// import '../styles/UserProfile.css'; // Assuming you have a CSS file for styling

// const UserProfile = () => {
//   const token = localStorage.getItem('token');

//   const [profileData, setProfileData] = useState({ newUsername: '', newEmail: '' });
//   const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '' });
//   const [message, setMessage] = useState('');

//   const handleProfileChange = (e) => {
//     setProfileData({ ...profileData, [e.target.name]: e.target.value });
//   };

//   const handlePasswordChange = (e) => {
//     setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
//   };

//   const handleProfileSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await updateProfile(profileData, token);
//       setMessage('Profile updated successfully!');
//     } catch (err) {
//       setMessage(err.response?.data || 'Profile update failed');
//     }
//   };

//   const handlePasswordSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await updatePassword(passwordData, token);
//       setMessage('Password updated successfully!');
//     } catch (err) {
//       setMessage(err.response?.data || 'Password update failed');
//     }
//   };

//   return (
//     <div className="profile-container">
//       <h2>User Profile</h2>
//       {message && <p className="message">{message}</p>}

//       <form onSubmit={handleProfileSubmit} className="form-section">
//         <h3>Update Profile</h3>
//         <input type="text" name="newUsername" placeholder="New Username" onChange={handleProfileChange} required />
//         <input type="email" name="newEmail" placeholder="New Email" onChange={handleProfileChange} required />
//         <button type="submit">Update Profile</button>
//       </form>

//       <form onSubmit={handlePasswordSubmit} className="form-section">
//         <h3>Change Password</h3>
//         <input type="password" name="currentPassword" placeholder="Current Password" onChange={handlePasswordChange} required />
//         <input type="password" name="newPassword" placeholder="New Password" onChange={handlePasswordChange} required />
//         <button type="submit">Update Password</button>
//       </form>
//     </div>
//   );
// };

// export default UserProfile;


// import React, { useState } from 'react';
// import { updateProfile, updatePassword } from '../api/user';
// import '../styles/UserProfile.css';

// const UserProfile = () => {
//   const token = localStorage.getItem('token');
//   const [selectedOption, setSelectedOption] = useState('');
//   const [profileData, setProfileData] = useState({ newUsername: '', newEmail: '' });
//   const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '' });
//   const [message, setMessage] = useState('');

//   const handleProfileChange = (e) => {
//     setProfileData({ ...profileData, [e.target.name]: e.target.value });
//   };

//   const handlePasswordChange = (e) => {
//     setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
//   };

//   const handleProfileSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await updateProfile(profileData, token);
//       setMessage('Profile updated successfully!');
//     } catch (err) {
//       setMessage(err.response?.data || 'Profile update failed');
//     }
//   };

//   const handlePasswordSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await updatePassword(passwordData, token);
//       setMessage('Password updated successfully!');
//     } catch (err) {
//       setMessage(err.response?.data || 'Password update failed');
//     }
//   };

//   return (
//     <div className="profile-wrapper">
//       <h2>Manage Your Profile</h2>
//       {message && <p className="message">{message}</p>}

//       <div className="option-buttons">
//         <button onClick={() => setSelectedOption('username')}>Update Username</button>
//         <button onClick={() => setSelectedOption('email')}>Update Email</button>
//         <button onClick={() => setSelectedOption('password')}>Change Password</button>
//       </div>

//       {selectedOption === 'username' && (
//         <form onSubmit={handleProfileSubmit} className="form-card">
//           <h3>Update Username</h3>
//           <input type="text" name="newUsername" placeholder="New Username" onChange={handleProfileChange} required />
//           <button type="submit">Update</button>
//         </form>
//       )}

//       {selectedOption === 'email' && (
//         <form onSubmit={handleProfileSubmit} className="form-card">
//           <h3>Update Email</h3>
//           <input type="email" name="newEmail" placeholder="New Email" onChange={handleProfileChange} required />
//           <button type="submit">Update</button>
//         </form>
//       )}

//       {selectedOption === 'password' && (
//         <form onSubmit={handlePasswordSubmit} className="form-card">
//           <h3>Change Password</h3>
//           <input type="password" name="currentPassword" placeholder="Current Password" onChange={handlePasswordChange} required />
//           <input type="password" name="newPassword" placeholder="New Password" onChange={handlePasswordChange} required />
//           <button type="submit">Update</button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default UserProfile;





// import React, { useState } from 'react';
// import { updateProfile, updatePassword } from '../api/user';
// import { getUserInfo } from '../utils/auth';
// import '../styles/UserProfile.css';

// const UserProfile = () => {
//   const token = localStorage.getItem('token');
//   const user = getUserInfo();

//   const [selectedOption, setSelectedOption] = useState('');
//   const [profileData, setProfileData] = useState({ newUsername: '', newEmail: '' });
//   const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '' });
//   const [message, setMessage] = useState('');

//   const handleProfileChange = (e) => {
//     setProfileData({ ...profileData, [e.target.name]: e.target.value });
//   };

//   const handlePasswordChange = (e) => {
//     setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
//   };

//   const handleProfileSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await updateProfile(profileData, token);
//       setMessage('Profile updated successfully!');
//     } catch (err) {
//       setMessage(err.response?.data || 'Profile update failed');
//     }
//   };

//   const handlePasswordSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await updatePassword(passwordData, token);
//       setMessage('Password updated successfully!');
//     } catch (err) {
//       setMessage(err.response?.data || 'Password update failed');
//     }
//   };

//   return (
//     <div className="profile-wrapper">
//       <h2>Your Profile</h2>
//       <img src='/useri.png' alt="User Icon" className="profile-icon" />

//       {user && (
//         <div className="user-info">
//           <p><strong>Username:</strong> {user.sub}</p>
//           <p><strong>Email:</strong> {user.email}</p>
//           {/* <p><strong>Role:</strong> {user.role}</p> */}
//           <p><strong>Role:</strong> {user.roles?.[0]}</p>

//         </div>
//       )}

//       {message && <p className="message">{message}</p>}

//       <div className="option-buttons">
//         <button onClick={() => setSelectedOption('username')}>Update Username</button>
//         <button onClick={() => setSelectedOption('email')}>Update Email</button>
//         <button onClick={() => setSelectedOption('password')}>Change Password</button>
//       </div>

//       {selectedOption === 'username' && (
//         <form onSubmit={handleProfileSubmit} className="form-card">
//           <h3>Update Username</h3>
//           <input type="text" name="newUsername" placeholder="New Username" onChange={handleProfileChange} required />
//           <button type="submit">Update</button>
//         </form>
//       )}

//       {selectedOption === 'email' && (
//         <form onSubmit={handleProfileSubmit} className="form-card">
//           <h3>Update Email</h3>
//           <input type="email" name="newEmail" placeholder="New Email" onChange={handleProfileChange} required />
//           <button type="submit">Update</button>
//         </form>
//       )}

//       {selectedOption === 'password' && (
//         <form onSubmit={handlePasswordSubmit} className="form-card">
//           <h3>Change Password</h3>
//           <input type="password" name="currentPassword" placeholder="Current Password" onChange={handlePasswordChange} required />
//           <input type="password" name="newPassword" placeholder="New Password" onChange={handlePasswordChange} required />
//           <button type="submit">Update</button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default UserProfile;




import React, { useState } from 'react';
import { updateProfile, updatePassword } from '../api/user';
import { getUserInfo } from '../utils/auth';
import '../styles/UserProfile.css';

const UserProfile = () => {
  const token = localStorage.getItem('token');
  const user = getUserInfo();

  const [selectedOption, setSelectedOption] = useState('');
  const [profileData, setProfileData] = useState({ newUsername: '', newEmail: '' });
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      const updatedData = {
        newUsername: profileData.newUsername || user.sub,
        newEmail: profileData.newEmail || user.email,
      };
      await updateProfile(updatedData, token);
      setMessage('Profile updated successfully! Please log in again to see changes.');
      setTimeout(() => {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }, 3000);
    } catch (err) {
      setMessage(err.response?.data || 'Profile update failed');
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    try {
      await updatePassword(passwordData, token);
      setMessage('Password updated successfully!');
    } catch (err) {
      setMessage(err.response?.data || 'Password update failed');
    }
  };

  return (
    <div className="profile-wrapper">
      <h2>Your Profile</h2>
      <img src="/useri.png" alt="User Icon" className="profile-icon" />

      {user && (
        <div className="user-info">
          <p><strong>Username:</strong> {user.sub}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.roles?.[0]}</p>
        </div>
      )}

      {message && <p className="message">{message}</p>}

      <div className="option-buttons">
        <button onClick={() => setSelectedOption('username')}>Update Username</button>
        <button onClick={() => setSelectedOption('email')}>Update Email</button>
        <button onClick={() => setSelectedOption('password')}>Change Password</button>
      </div>

      {selectedOption === 'username' && (
        <form onSubmit={handleProfileSubmit} className="form-card">
          <h3>Update Username</h3>
          <input
            type="text"
            name="newUsername"
            placeholder="New Username"
            onChange={handleProfileChange}
            required
          />
          <button type="submit">Update</button>
        </form>
      )}

      {selectedOption === 'email' && (
        <form onSubmit={handleProfileSubmit} className="form-card">
          <h3>Update Email</h3>
          <input
            type="email"
            name="newEmail"
            placeholder="New Email"
            onChange={handleProfileChange}
            required
          />
          <button type="submit">Update</button>
        </form>
      )}

      {selectedOption === 'password' && (
        <form onSubmit={handlePasswordSubmit} className="form-card">
          <h3>Change Password</h3>
          <input
            type="password"
            name="currentPassword"
            placeholder="Current Password"
            onChange={handlePasswordChange}
            required
          />
          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            onChange={handlePasswordChange}
            required
          />
          <button type="submit">Update</button>
        </form>
      )}
    </div>
  );
};

export default UserProfile;
