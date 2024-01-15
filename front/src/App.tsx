// src/App.js
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import Login from './login';
import Game  from './Game';
import Chat from './Chat';
function App (){
  const [isLogged, setIsLogged] = useState(()=>{
    const status = localStorage.getItem('Logged');
    return status? JSON.parse(status): false;
  })
  const [isFirstLog, SetisFirstLogin] = useState(() =>{
    const status = localStorage.getItem('Firstlog')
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
        <Route path="/chat" element={!isLogged? <Navigate to='/login' replace/>: <Chat/>} />
        {/* <Route path="game" element={!isFirst/> */}
      </Routes>
    </Router>
  );
};

export default App;
