import React, { useState, useEffect } from 'react';
import axios from 'axios';

const History = ({ user }) => {
  const [gameHistory, setGameHistory] = useState([]);

  useEffect(() => {
    const fetchGameHistory = async () => {
      try {
        const response = await axios.get(process.env.REACT_APP_backURL+`/game/history/${user.id}`, {withCredentials:true});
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
            src={game.P1.image }
            alt="user"
            style={{ width: "50px" }}
          />
          <span className="Score1">{game.P1score}</span>
          <span className="Score">VS</span>
          <span className="Score2">{game.P2score}</span>
          <img
            className="PRight"
            src={game.P2.image}
            alt="opponent"
            style={{ width: "50px" }}
          />
        </div>
      ))}
    </div>
  );
};

export default History;

