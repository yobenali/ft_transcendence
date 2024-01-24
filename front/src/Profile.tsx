import React, { useState, useEffect } from "react";
import axios from "axios";
import './Profile.css';

interface User {
    id: number;
    name: string;
    image: string;
    login: string;
}

interface ProfileProps {
    user: User;
}

function Profile({ user }: ProfileProps) {

    return (
        <div className="Profile">
        <div className="Container">
            <div className="overview">
                <img src={user.image} alt="UserImg" className="UserImg" style={{width:"100px"}} />
                <p> {user.name} </p>
                <div className="progress">
                    <div className="progress-value"></div>
                </div>
            </div>
        </div>
        <div className="History"></div>
        </div>
    );
}
export default Profile;
