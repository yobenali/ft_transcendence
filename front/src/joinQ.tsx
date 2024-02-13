import React, { useState } from "react";
import { io } from "socket.io-client";
import GameCustoms from "./GameCustoms";
import GameCanva from "./GameCustoms";

const socket = io('http://localhost:3003/game', {transports: ['websocket'],withCredentials: true})

const joinQ: React.FC = () => {
    const [inGame, setInGame] = useState<boolean>()
    const handleJoinQ = () => {
        socket.emit('JoinQueue')
    }
    const handleQuit= () =>{
        socket.emit('quitGame')
    }
    if (inGame === undefined){

        socket.emit('isgame')
    }
    socket.on('isgame', (data)=>{
    console.log('kk '+data)
    setInGame(data)
        // if (data === true)
            // window.location.assign("http://localhost:3000/settings")
        })
    useState([inGame])
    return (
      (inGame ? <div>
        <h1>PingPongGame</h1>
            <GameCustoms socket={socket}/>
        <button onClick={handleQuit}>quit</button>
      </div> :
        <div>
                <h1>join a Game</h1>
            <button onClick={handleJoinQ}>join Q</button>
            <button onClick={handleQuit}>quit</button>
        </div>)
    );
};

export default joinQ;