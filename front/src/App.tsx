import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import Login from './login';
import Home from './Home';
import Chat from './Chat';
import Game from './Game';
import Profile from './Profile';
import Settings from './Settings';
import Navbar from './Navbar';
import JoinQ from "./joinQ";
import GameCustoms from './GameCustoms';
import TWOFAPop from './2fa';
import { io } from "socket.io-client";
import axios from 'axios';
import { Toaster } from 'react-hot-toast';

const socket = io(process.env.REACT_APP_backURL + "/game", { transports: ['websocket'] });

const App: React.FC = () => {
  const [inGame, setInGame] = useState<boolean>();
  const [is2faCheck, setIs2faCheck] = useState<boolean>(() => {
    const status = localStorage.getItem('2facheck');
    return status ? JSON.parse(status) : false;
  });
  const [is2fa, setIs2fa] = useState<boolean>(false);
  const [isLogged, setIsLogged] = useState<boolean>(() => {
    const status = localStorage.getItem('Logged');
    return status ? JSON.parse(status) : false;
  });

  const handleJoinQ = () => {
    socket.emit('JoinQueue');
  }

  const handleQuit = () => {
    socket.emit('quitGame');
  }

  useEffect(() => {
    if (inGame === undefined) {
      socket.emit('isgame');
    }
    socket.on('isgame', (data) => {
      console.log('kk ' + data);
      setInGame(data);
      if (data === true) {
        setInGame(true);
      }
    });
  }, [inGame]);

  useEffect(() => {
    const check = async () => {
      const m = await axios.get(process.env.REACT_APP_backURL + "/auth/check", { withCredentials: true });
      const d = m.data;
      if (d.status === 404)
        setIsLogged(false);
      console.log(d);
    };
    check();
  }, []);

  useEffect(() => {
    if (isLogged) {
      CheckTwoFa();
    }
  }, [isLogged]);

  const CheckTwoFa = async () => {
    try {
      const response = await axios.get(process.env.REACT_APP_backURL + "/2fa/status", { withCredentials: true });
      const twoFaStatus = response.data;
      console.log("twoFa =>", twoFaStatus);
      if (twoFaStatus === true) {
        setIs2fa(true);
      }
      else 
        localStorage.setItem('2facheck', 'false');
        // setIs2faCheck(false);
    } catch (error) {
      console.error("Error checking 2FA status:", error);
    }
  };
    useEffect(() => {
      setIs2faCheck(localStorage.getItem('2facheck') === 'true' ? true : false);
      console.log('2fa check : ', is2faCheck);
      console.log('2fa : ', is2fa);
      console.log('logged : ', isLogged);

    },[is2faCheck])
  return (
    (inGame ? <GameCustoms socket={socket} /> : 
    <Router>
      <Toaster/>
      {((isLogged && is2faCheck && is2fa) || (isLogged && !is2faCheck && !is2fa)) && <Navbar />}
      <Routes>
        <Route path="/" element={isLogged ? <Navigate to='/home' replace/> : <Login isLogged={isLogged} setIsLogged={setIsLogged} />} />
        <Route path="/home" element={!isLogged ? <Navigate to='/' replace /> : (is2fa && !is2faCheck) ? <TWOFAPop close={setIs2fa} /> : <Home />} />
        <Route path="/chat" element={!isLogged ? <Navigate to='/' replace/> : <Chat/>} />
        <Route path="/game" element={!isLogged ? <Navigate to='/' replace/> : <Game/>} />
        <Route path="/profile/:user" element={!isLogged ? <Navigate to='/' replace/> : <Profile/>} />
        <Route path="/settings" element={!isLogged ? <Navigate to='/' replace/> : <Settings/>} />
        <Route path="/queue" element={isLogged && inGame ? <JoinQ/> : <Navigate to='/home' replace/>} />
      </Routes>
    </Router>
      )
  );
};

export default App;
