import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import Login from './login';
import Home  from './Home';
import Chat from './Chat';
import Game from './Game';
import Profile from './Profile';
import Settings from './Settings';
import Navbar from './Navbar';

import axios from 'axios';
import IMG from './assets/mcharouh.jpg'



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

  // interface User {
  //   id: 94490;
  //   name: "Mehdi Charouh";
  //   image: typeof IMG;
  //   login: "mcharouh";
  // }

  // const userInstance: User = {
  //   id: 94490,
  //   name: "Mehdi Charouh",
  //   image: IMG,
  //   login: "mcharouh",
  // };

  return (
    
    <Router>
      {isLogged && <Navbar />} 
      <Routes>
        <Route path="/" element={isLogged?<Navigate to='/home' replace/> : <Login isLogged={isLogged} setIsLogged={setIsLogged} />} />
        <Route path="/home" element={!isLogged? <Navigate to='/' replace/>: <Home/>} />
        <Route path="/chat" element={!isLogged? <Navigate to='/' replace/>: <Chat/>} />
        <Route path="/game" element={!isLogged? <Navigate to='/' replace/>: <Game/>} />
        <Route path="/profile" element={!isLogged? <Navigate to='/' replace/>: <Profile/>} />
        <Route path="/settings" element={!isLogged? <Navigate to='/' replace/>: <Settings/>} />
      </Routes>
    </Router>
  );
};

export default App;
