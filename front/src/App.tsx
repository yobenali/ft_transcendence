// src/App.js
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import Login from './login';
import Home  from './Home';
import Chat from './Chat';
function App (){
  const [isLogged, setIsLogged] = useState(()=>{
    const status = localStorage.getItem('Logged');
    return status? JSON.parse(status): false;
  })
  useEffect(()=> {
    localStorage.setItem('Logged', isLogged)
    console.log(isLogged);
  },[isLogged]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={isLogged?<Navigate to='/home' replace/> : <Login isLogged={isLogged} setIsLogged={setIsLogged} />} />
        <Route path="/home" element={!isLogged? <Navigate to='/' replace/>: <Home/>} />
        <Route path="/chat" element={!isLogged? <Navigate to='/' replace/>: <Chat/>} />
      </Routes>
    </Router>
  );
};

export default App;
