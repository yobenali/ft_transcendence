import axios from 'axios';
import React, { Dispatch, useEffect } from 'react';
import { Link, redirect } from 'react-router-dom';
import './App.css';
// import {Cookies} from 'react-cookie'


function Login({isLogged, setIsLogged}: {isLogged: boolean, setIsLogged: Dispatch<boolean>}): JSX.Element {
  const handleLogin = async () => {
      window.location.href = 'http://localhost:3003/auth/42';
      localStorage.setItem('Logged', 'true')
  };

  useEffect(()=>{
      const getLoggedstatus = async () => {
           axios.get("http://localhost:3003/auth/check", {withCredentials: true})
          .then((responce)=>{
            if (responce.data.status === 200){
              setIsLogged(true)
            }else{}
          })
      }
      getLoggedstatus();
  },[]);
  return (
    <div className="App">
      <button onClick={handleLogin}>Login with 42</button> 
    </div>
  );
}

export default Login;
