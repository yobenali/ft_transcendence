// Game.tsx
import React, { useState } from 'react';
import ResponsiveCanvas from './ResponsiveCanvas';
import CustomizationModal from './CustomizationModal';
import './Game.css';

const Game: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="game-container">
      <div className="cadre">
        <ResponsiveCanvas />
        <div className="player-info">
          <p className="player-name">Player Name</p>
        </div>
        <div className="score">
          <div className="player-score">0</div>
          <div className="score-separator">:</div>
          <div className="opponent-score">0</div>
        </div>
        <div className="opponent-info">
          <p className="opponent-name">Opponent Name</p>
        </div>
      </div>
    </div>
  );
};

export default Game;


