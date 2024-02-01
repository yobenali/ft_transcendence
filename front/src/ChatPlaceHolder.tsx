import React from "react";
import { useState } from "react";
import './ChatPlaceHolder.css';
import spacePong from './assets/SpacePong.png'; // with import

const ChatPlaceHolder = () => {
    return (

        <div className="ChatPlaceHolder">
            <img className="watermark" src={spacePong}/>

        </div>
    )
}


export default ChatPlaceHolder;