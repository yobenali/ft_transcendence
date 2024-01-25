// src/App.js
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import Login from './login';
import Game  from './Game';
import Chat from './Chat';
import axios from 'axios';
function App (){
  const [isLogged, setIsLogged] = useState(()=>{
    const status = localStorage.getItem('Logged');
    return status? JSON.parse(status): false;
  })
   const check = ()=>{
     console.log("===")
    const m = axios.get("http://localhost:3003/auth/check", {withCredentials: true})
    m.then((rsp)=>{
      const d = rsp.data
      // if (rsp.status === 200)
      console.log(d)
    })
   }
  useEffect(()=> {
    localStorage.setItem('Logged', isLogged)
    check()
    console.log('==', isLogged);
  },[isLogged]);

  return (
    
    <Router>
      <Routes>
        <Route path="/login" element={isLogged?<Navigate to='/game' replace/> : <Login isLogged={isLogged} setIsLogged={setIsLogged} />} />
        <Route path="/game" element={!isLogged? <Navigate to='/login' replace/>: <Game/>} />
        <Route path="/chat" element={!isLogged? <Navigate to='/login' replace/>: <Chat/>} />
      </Routes>
    </Router>
  );
};

export default App;
