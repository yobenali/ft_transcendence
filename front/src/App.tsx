// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import login from './login';
import Callback from './callback';
import Game  from './Game';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" Component={login} />
        <Route path="/game" element={<Game/>} />
        <Route path="/auth/42/callback" Component={Callback} />
      </Routes>
    </Router>
  );
};

export default App;
