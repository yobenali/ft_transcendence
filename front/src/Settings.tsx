import React from "react";
import SwitchButton from "./SwitchButton";
import "./Settings.css";

const Settings: React.FC = () => {
    return (
        <div className="Settings-Container">
            <div className="tfa"/>
            <h2>When enabled, Two-Factor Authentication adds an extra layer of security to your online account.</h2>
            <SwitchButton />
            <div className="change-name"/>
            <h2>Choose your own unique name handle and challenge your Friends with a new look!</h2>
            <input type="text" id="usernameInput" placeholder="Change Username" />
            <div className="change-background"/>
            <h2>Choose your own unique background and make your Profile with a new look!</h2>
            <div className="delete-account"/>
            <h2>Are you sure you want to delete your account?</h2>
            <SwitchButton />
        </div>
    );
};

export default Settings;