import React, { useState } from "react";
import { io } from "socket.io-client";
import GameCustoms from "./GameCustoms";
import GameCanva from "./GameCustoms";

const socket = io('http://192.168.8.13000:3003/game', {transports: ['websocket'],withCredentials: true})

const JoinQ: React.FC = () => {

    const handleQuit= () =>{
        socket.emit('quitGame')
    }
    return (
        <div> 
        <h1>PingPongGame</h1>
            <GameCustoms socket={socket}/>
        </div> 
    );
};

export default JoinQ;