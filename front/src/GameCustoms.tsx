import React, { useEffect, useState } from "react";
import { Socket } from "socket.io-client";
import Game from "./Game";
import GameSetup from "./GameCanva";
import './CustomizationModal.css'; // Import CSS file for styling
import { User } from "./Chat";
import axios from "axios";

export type Customs={
  matchId: number
  P1ID: number
  P2ID: number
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
    const [P1, setP1] = useState<User>()
    const [P2, setP2] = useState<User>()    
    const [P1ID, setP1ID] = useState<number>()
    const [P2ID, setP2ID] = useState<number>()
    const handleReady = () => {
        console.log('==> data emited', selectedBallColor, selectedBackground, selectedPaddleColor)
        socket.emit("readyForGame", 
        {'ballColor': selectedBallColor,
        'paddleColor': selectedPaddleColor,
        'map': selectedBackground})
    }
if (startGame === undefined)
    socket.emit('getCustoms')

      

  // if (P1ID === undefined || P2ID === undefined){
  //   socket.emit("Players_ids")
  //   console.log('emiting from game')
  // }
  // socket.on('Players_ids', (obj)=>{
  //   console.log('ids are :', obj)
  //   setP1ID(obj.P1ID)
  //   setP2ID(obj.P2ID)
  // })
  const fetchUsers = async () => {
    // console.log("fetchiiiin users=========>", P1ID, P2ID)
    try{
      if (P1ID !== undefined && P2ID !== undefined){

        const response = await axios.get(process.env.REACT_APP_backURL+"/profile/info/"+P1ID, { withCredentials: true });
        if(response.status === 200){
          // console.log('=>', response.data)
          setP1(response.data)
        }
        const rsp = await axios.get(process.env.REACT_APP_backURL+"/profile/info/"+P2ID, { withCredentials: true });
        if (response.status === 200){
          // console.log('=>', rsp.data)
          setP2(rsp.data)
        }
      }
    }catch(e){
      console.log('in game', e)
    }
  }
  const handleQuit= () =>{
    socket.emit('quitGame')
  }
  
  socket.on('getCustoms', (msg)=>{
    setP1ID(msg.P1ID)
    setP2ID(msg.P2ID)
    setStartGame(msg)
    
    console.log("=====game customs ====> ", msg)
    // console.log("=====users:====> ", P1)
    // console.log("=====users:====> ", P2)
  })
  useEffect(()=>{
    fetchUsers()
},[P1ID, P2ID])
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
            <div
              className="ball"
              style={{ backgroundColor: selectedBallColor }}
            ></div>
          <div className="color-options">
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
                value="red"
                checked={selectedBallColor === '#FF0000'}
                onChange={() => handleBallColorChange('#FF0000')}
              />
              Red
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
                value="red"
                checked={selectedPaddleColor === '#FF0000'}
                onChange={() => handlePaddleColorChange('#FF0000')}
              />
              Red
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
          </div>
        </div>
            <div className="buttons-section">
              <button className='save' onClick={handleReady}>Save</button>
              <button className='cancel' onClick={handleQuit}>Cancel</button>
            </div>
          </div>: 
        <div>
            <GameSetup socket={socket}  Customs={startGame} P1={P1} P2={P2}/>
        </div>
        )
    )
}

export default GameCustoms