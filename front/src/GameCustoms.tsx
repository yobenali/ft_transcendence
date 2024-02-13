import React, { useEffect, useState } from "react";
import { Socket } from "socket.io-client";
import Game from "./Game";
import GameSetup from "./GameCanva";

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
    const [map, setMap] = useState<number>(0)
    // fct where map are identified with index ?
    const [startGame, setStartGame] = useState<Customs>()
    
    const handleReady = () => {
        socket.emit("readyForGame", 
        {'ballColor': ballColor,
        'paddleColor': paddleColor,
        'map': map})
    }
if (startGame === undefined)
    socket.emit('getCustoms')

socket.on('getCustoms', (msg)=>{
    setStartGame(msg)
    console.log("=====> ", msg)
})
    return(
        ( startGame === undefined?
        <div>            
        <h1>choose ur ball map:</h1>
        <br></br>
        <label>
        <input
            checked={map === 0}
            type="checkbox"
            onChange={()=>setMap(0)}
            />
            WHITE</label>
        <br></br>
        <label>
            <input
              checked={map === 1}
              onChange={()=>setMap(1)}
              type="checkbox"
              />RED</label>
        <br></br>
        <label>
            <input
              checked={map === 2}
              value="#0000FF"
              onChange={()=>setMap(2)}
              type="checkbox"
            />BLUE
        </label>
            <h1>choose ur ball color:</h1>
            <br></br>
            <label>
            <input
                checked={ballColor === '#000000'}
                type="checkbox"
                onChange={()=>setBallColor("#000000")}
                />
                WHITE</label>
            <br></br>
            <label>
                <input
                  checked={ballColor === '#FF0000'}
                  onChange={()=>setBallColor("#FF0000")}
                  type="checkbox"
                  />RED</label>
            <br></br>
            <label>
                <input
                  checked={ballColor === '#0000FF'}
                  onChange={()=>setBallColor("#0000FF")}
                  type="checkbox"
                />BLUE
            </label>
            <h1>choose ur paddle color:</h1>
            <br></br>
            <label>
            <input
                checked={paddleColor === '#000000'}
                type="checkbox"
                onChange={()=>setpaddleColor("#000000")}
                />
                WHITE</label>
            <br></br>
            <label>
                <input
                  checked={paddleColor === '#FF0000'}
                  onChange={()=>setpaddleColor("#FF0000")}
                  type="checkbox"
                  />RED</label>
            <br></br>
            <label>
                <input
                  checked={paddleColor === '#0000FF'}
                  onChange={()=>setpaddleColor("#0000FF")}
                  type="checkbox"
                />BLUE
            </label>
            <button onClick={handleReady}>READYYY</button>
        </div>: 
        <div>
            <GameSetup socket={socket}  Customs={startGame}/>
        </div>
        )
    )
}

export default GameCustoms