// src/App.js
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import Login from './login';
import Callback from './callback';
import Game  from './Game';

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
        <Route path="/login" element={isLogged?<Navigate to='/game' replace/> : <Login isLogged={isLogged} setIsLogged={setIsLogged} />} />
        <Route path="/game" element={!isLogged? <Navigate to='/login' replace/>: <Game/>} />
      </Routes>
    </Router>
  );
};

export default App;
