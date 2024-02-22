import React, { useState, useEffect } from 'react';
import axios from 'axios';
import PlaceHolder from "./assets/mcharouh.jpg";

const History = ({ user }) => {
  const [gameHistory, setGameHistory] = useState([]);

  useEffect(() => {
    const fetchGameHistory = async () => {
      try {
        const response = await axios.get(process.env.REACT_APP_backURL+`/game/history/${user.id}`);
        console.log("the history", response.data);
        setGameHistory(response.data);
      } catch (error) {
        console.error('Error fetching game history:', error);
      }
    };

    if (user) {
      fetchGameHistory();
    }
  }, [user]);

  return (
    <div className="History">
      <header className="_History">HISTORY</header>
      {gameHistory.map((game, index) => (
        <div key={index} className="playerVsPlayer">
          <img
            className="PLeft"
            src={user ? user.image : ""}
            alt="user"
            style={{ width: "50px" }}
          />
          <span className="Score">VS</span>
          <img
            className="PRight"
            src={game.P2 ? game.P2.image : PlaceHolder}
            alt="opponent"
            style={{ width: "50px" }}
          />
          <span className="Score">{game.P1score} - {game.P2score}</span>
        </div>
      ))}
    </div>
  );
};

export default History;

