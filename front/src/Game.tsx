import React from "react";
import ResponsiveCanvas from "./ResponsiveCanvas"; 
import './Game.css'; 

const Game: React.FC = () => {
    return (
        <div className="game-container">
            <div className="cadre">
                <ResponsiveCanvas /> {/* Replace the canvas element with the ResponsiveCanvas component */}
                <div className="player-info">
                    {/* <img src={IMG} alt="Player Avatar" className="player-avatar" /> */}
                    <p className="player-name">Player Name</p>
                </div>
                <div className="score">
                    <div className="player-score">0</div>
                    <div className="score-separator">:</div>
                    <div className="opponent-score">0</div>
                </div>
                <div className="opponent-info">
                    <p className="opponent-name">Opponent Name</p>
                    {/* Add opponent avatar/image if available */}
                </div>
            </div>
        </div>
    );
};

export default Game;

