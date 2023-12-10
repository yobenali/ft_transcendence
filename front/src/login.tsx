import axios from 'axios';
import React from 'react';
import { Link } from 'react-router-dom';
import './App.css';
// import {Cookies} from 'react-cookie'

function login() {
  const handleLogin = async () => {
    try {
      // cookies.
      // Redirect to your server's 42 authentication route
      // window.location.href = 'http://localhost:3003/auth/42';
      // const resp = await axios.get("http://localhost:3003/auth/42", {withCredentials: true});
      // if (resp.status)
        // console.log("azeazeazeaze");
      window.open('http://localhost:3003/auth/42', "_self");
      
    } catch (error) {
      console.error('Login failed:', error);
    }
    // check user before is already logged in
    // if (localStorage.getItem('loggedIN'))
    //   window.location.href = 'http://localhost:3000/game'
  };
  return (
    <div className="App">
      <button onClick={handleLogin}>Login with 42</button> 
    </div>
  );
}

export default login;
