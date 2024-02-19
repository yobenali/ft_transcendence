import React, { useEffect, useState } from "react";
import { Socket } from "socket.io-client";
import Game from "./Game";
import GameSetup from "./GameCanva";
import './CustomizationModal.css'; // Import CSS file for styling

export type Customs={
  matchId: number
  P1BallColor: string
  P1PaddleColor: string
  P1map: number
  P2BallColor: string
  P2PaddleColor: string
  P2map: number
  ballColor: string
}
function GameCustoms({socket}:{socket: Socket}): JSX.Element {
    const [ballColor, setBallColor] = useState<string>('#FFFFFF')
    const [paddleColor, setpaddleColor] = useState<string>('#000000')
    const [map, setMap] = useState<string>('')
    const [selectedBallColor, setSelectedBallColor] = useState<string>('#FFFFFF');
    const [selectedPaddleColor, setSelectedPaddleColor] = useState<string>('#FFFFFF');
    const [selectedBackground, setSelectedBackground] = useState<'space' | 'black'>('black'); 
    // fct where map are identified with index ?
    const [startGame, setStartGame] = useState<Customs>()
    
    const handleReady = () => {
        console.log('==> data emited', selectedBallColor, selectedBackground, selectedPaddleColor)
        socket.emit("readyForGame", 
        {'ballColor': selectedBallColor,
        'paddleColor': selectedPaddleColor,
        'map': selectedBackground})
    }
if (startGame === undefined)
    socket.emit('getCustoms')


const handleQuit= () =>{
        socket.emit('quitGame')
}

socket.on('getCustoms', (msg)=>{
    setStartGame(msg)
    console.log("=====game customs ====> ", msg)
})
const handleBallColorChange = (color: string) => {
    setSelectedBallColor(color);
  };

  const handlePaddleColorChange = (color: string) => {
    setSelectedPaddleColor(color);
  };

  const handleBackgroundChange = (background: 'space' | 'black') => {
      setSelectedBackground(background); 
  };

    return(
        ( startGame === undefined?
            <div className="customization-modal">
            <div className="background-section">
              <h3>Select background canvas:</h3>
              <div
                className={`space-background ${selectedBackground === 'space' ? 'selected' : ''}`}
                onClick={() => handleBackgroundChange('space')}
              />
              <div
                className={`black-background ${selectedBackground === 'black' ? 'selected' : ''}`}
                onClick={() => handleBackgroundChange('black')}
              />
            </div>
            <div className="ball-section">
              <h3>Select Ball Color:</h3>
              <div className="color-options">
                <div
                  className="ball"
                  style={{ backgroundColor: selectedBallColor }}
                ></div>
                <label>
                  <input
                    type="radio"
                    name="ballColor"
                    value="white"
                    checked={selectedBallColor === '#FFFFFF'}
                    onChange={() => handleBallColorChange('#FFFFFF')}
                  />
                  White
                </label>
                <label>
                  <input
                    type="radio"
                    name="ballColor"
                    value="blue"
                    checked={selectedBallColor === '#0000FF'}
                    onChange={() => handleBallColorChange('#0000FF')}
                  />
                  Blue
                </label>
                <label>
                  <input
                    type="radio"
                    name="ballColor"
                    value="red"
                    checked={selectedBallColor === '#FF0000'}
                    onChange={() => handleBallColorChange('#FF0000')}
                  />
                  Red
                </label>
              </div>
            </div>
            <div className="paddle-section">
              <h3>Select Paddle Color:</h3>
              <div className="color-options">
                <div
                  className="paddle"
                  style={{ backgroundColor: selectedPaddleColor }}
                ></div>
                <label>
                  <input
                    type="radio"
                    name="paddleColor"
                    value="white"
                    checked={selectedPaddleColor === '#FFFFFF'}
                    onChange={() => handlePaddleColorChange('#FFFFFF')}
                  />
                  White
                </label>
                <label>
                  <input
                    type="radio"
                    name="paddleColor"
                    value="blue"
                    checked={selectedPaddleColor === '#0000FF'}
                    onChange={() => handlePaddleColorChange('#0000FF')}
                  />
                  Blue
                </label>
                <label>
                  <input
                    type="radio"
                    name="paddleColor"
                    value="red"
                    checked={selectedPaddleColor === '#FF0000'}
                    onChange={() => handlePaddleColorChange('#FF0000')}
                  />
                  Red
                </label>
              </div>
            </div>
            <div className="buttons-section">
              <button className='save' onClick={handleReady}>Save</button>
              <button className='cancel' onClick={handleQuit}>Cancel</button>
            </div>
          </div>: 
        <div>
            <GameSetup socket={socket}  Customs={startGame}/>
        </div>
        )
    )
}

export default GameCustoms