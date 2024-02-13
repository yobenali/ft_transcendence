import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import Login from './login';
import Home  from './Home';
import Chat from './Chat';
import Game from './Game';
import Profile from './Profile';
import Settings from './Settings';
import Navbar from './Navbar';
import * as Icons from '@radix-ui/react-icons';
import axios from 'axios';
import IMG from './assets/mcharouh.jpg'
import toast, { Toaster } from 'react-hot-toast';


function App (){
  const [isLogged, setIsLogged] = useState(()=>{
    const status = localStorage.getItem('Logged');
    return status? JSON.parse(status): false;
  })
   const check = ()=>{
    const m = axios.get("http://localhost:3003/auth/check", {withCredentials: true})
    m.then((rsp)=>{
      const d = rsp.data
<<<<<<< Updated upstream
<<<<<<< Updated upstream
<<<<<<< Updated upstream
      // if (rsp.status === 200)
      // console.log(d)
=======
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
      if (d.status === 404)
        setIsLogged(false)
      console.log(d)
>>>>>>> Stashed changes
    })
   }
  useEffect(()=> {
    check()
<<<<<<< Updated upstream
<<<<<<< Updated upstream
<<<<<<< Updated upstream
=======
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
    localStorage.setItem('Logged', isLogged)
    console.log('==', isLogged);
>>>>>>> Stashed changes
  },[isLogged]);
  return (
    <Router>
      <Toaster/>
      {isLogged && <Navbar />} 
      <Routes>
        <Route path="/" element={isLogged?<Navigate to='/home' replace/> : <Login isLogged={isLogged} setIsLogged={setIsLogged} />} />
        <Route path="/home" element={!isLogged? <Navigate to='/' replace/>: <Home/>} />
        <Route path="/chat" element={!isLogged? <Navigate to='/' replace/>: <Chat/>} />
        <Route path="/game" element={!isLogged? <Navigate to='/' replace/>: <Game/>} />
        <Route path="/profile/:user" element={!isLogged? <Navigate to='/' replace/>: <Profile/>} />
        <Route path="/settings" element={!isLogged? <Navigate to='/' replace/>: <Settings/>} />
      </Routes>
    </Router>
  );
};

export default App;
