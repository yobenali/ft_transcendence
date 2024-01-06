// Root.js
import React from 'react';
import { Outlet, Link } from 'react-router-dom';

const Root: React.FC = () => {
  return (
    <div className="rtbody">
      <nav>
        <ul>
          <li><Link to="/">Root</Link></li>
          <li><Link to="/Home">Home</Link></li>
          <li><Link to="/Chat">Chat</Link></li>
          <li><Link to="/Game">Game</Link></li>
          <li><Link to="/Login">Login</Link></li>
          <li><Link to="/Settings">Settings</Link></li>
          <li><Link to="/Error">ErrorPage</Link></li>
        </ul>
      </nav>
      <Outlet />
    </div>
  );
};

export default Root;