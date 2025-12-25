// components/Navbar.jsx
import React, { useContext } from 'react';
import { UserContext } from '../UserContext';


function Navbar() {
  const username = useContext(UserContext);

  return (
    <nav className="p-4 bg-blue-400 text-white">
      <h1>Welcome, {username}</h1>
    </nav>
  );
}

export default Navbar;
