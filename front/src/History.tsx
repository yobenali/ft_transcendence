import React from 'react';
import PlaceHolder from "./assets/mcharouh.jpg";


const History = ({ user }) => {
  return (
    <div className="History">
      <header className="_History">HISTORY</header>
      <div className="playerVsPlayer">
        <img
          className="PLeft"
          src={user ? user.image : ""}
          alt="msg"
          style={{ width: "50px" }}
        />
        <span className="Score">VS</span>
        <img
          className="PRight"
          src={PlaceHolder}
          alt="msg"
          style={{ width: "50px" }}
        />
      </div>
      <div className="playerVsPlayer">
        <img
          className="PLeft"
          src={user ? user.image : ""}
          alt="msg"
          style={{ width: "50px" }}
        />
        <span className="Score">VS</span>
        <img
          className="PRight"
          src={PlaceHolder}
          alt="msg"
          style={{ width: "50px" }}
        />
      </div>
    </div>
  );
};

export default History;
