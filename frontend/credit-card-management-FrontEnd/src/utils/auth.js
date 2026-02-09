// import { jwtDecode } from 'jwt-decode';

// export const getUserRole = () => {
//   const token = localStorage.getItem('token');
//   if (!token) return null;

//   try {
//     const decoded = jwtDecode(token);
//     const roles = decoded.roles || []; 
//     if (roles.includes('ADMIN')) return 'ADMIN';
//     if (roles.includes('USER')) return 'USER';
//     return null;
//   } catch (err) {
//     return null;
//   }
// };

// export const isAuthenticated = () => {
//   const token = localStorage.getItem('token');
//   return !!token;
// };


import { jwtDecode } from 'jwt-decode';

export const getUserInfo = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch (err) {
    return null;
  }
};

// export const getUserRole = () => {
//   const user = getUserInfo();
//   if (!user) return null;

//   const roles = user.roles || [];
//   if (roles.includes('ADMIN')) return 'ADMIN';
//   if (roles.includes('USER')) return 'USER';
//   return null;
// };

export const getUserRole = () => {
  const user = getUserInfo();
  if (!user) return null;

  const roles = user.roles || [];

  if (roles.includes('ROLE_ADMIN') || roles.includes('ADMIN')) return 'ADMIN';
  if (roles.includes('ROLE_USER') || roles.includes('USER')) return 'USER';

  return null;
};


export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};
