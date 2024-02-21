import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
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
import { io } from "socket.io-client";
import JoinQ from "./joinQ";
// require('dotenv').config();

import GameCustoms from './GameCustoms';

// require('dotenv').config();


const socket = io(process.env.REACT_APP_backURL+"/game", {transports: ['websocket']})

function App (){
  const [inGame, setInGame] = useState<boolean>()
  const [isLogged, setIsLogged] = useState(()=>{
    const status = localStorage.getItem('Logged');
    return status? JSON.parse(status): false;
  })
  const handleJoinQ = () => {
    socket.emit('JoinQueue')}

    const handleQuit= () =>{
        socket.emit('quitGame')
    }
    if (inGame === undefined){

        socket.emit('isgame')
    }
    socket.on('isgame', (data)=>{
    console.log('kk '+data)
    setInGame(data)
        if (data === true){
          
          setInGame(true)
        }
        // window.location.assign("http://10.14.2.100:3000/settings")
        })

   const check = ()=>{
     console.log("===")
    const m = axios.get(process.env.REACT_APP_backURL+"/auth/check", {withCredentials: true})
    m.then((rsp)=>{
      const d = rsp.data
      if (d.status === 404)
        setIsLogged(false)
      console.log(d)
    })
   }
  useEffect(()=> {
    check()
    localStorage.setItem('Logged', isLogged)
    console.log('==', isLogged);
  },[]);


  return (
    (inGame ? <GameCustoms socket={socket} /> : 
    <Router>
      <Toaster/>
      {isLogged && <Navbar />}
      {/* {isLogged && is2faCheck && <Navbar />}  */}
      <Routes>
        <Route path="/" element={isLogged?<Navigate to='/home' replace/> : <Login isLogged={isLogged} setIsLogged={setIsLogged} />} />
        <Route path="/home" element={!isLogged? <Navigate to='/' replace/>: <Home/>} />
        <Route path="/chat" element={!isLogged? <Navigate to='/' replace/>: <Chat/>} />
        <Route path="/game" element={!isLogged? <Navigate to='/' replace/>: <Game/>} />
        <Route path="/profile/:user" element={!isLogged? <Navigate to='/' replace/>: <Profile/>} />
        <Route path="/settings" element={!isLogged? <Navigate to='/' replace/>: <Settings/>} />
        <Route path="/queue" element={isLogged && inGame? <JoinQ/>:<Navigate to='/home' replace/>} />

      </Routes>
    </Router>
      )
  );
};

export default App;
