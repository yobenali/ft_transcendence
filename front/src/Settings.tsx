import React, { useState, useEffect } from 'react';
import axios from "axios";
import SwitchButton from './SwitchButton';
import './Settings.css';

interface User {
  id: number,
  username: string,
  image:string
}

type PopupProps = {
  close:()=>void;
}

const Settings = ({close}:PopupProps) => {
  const [newUserName, SetNewUserName] = useState<string>("");
  const [User, SetUSer] = useState<User | null>();
  const [showPopup, setShowPopup] = useState(false);
  const [dfaCode, setDfaCode] = useState<string>("");
  const [tfaEnabled, setTfaEnabled] = useState(false);
  const [tempFA, setTemp] = useState<boolean>(true);
  const [isUsernameValid, setIsUsernameValid] = useState<boolean>(true);
  const [dfa, Set2Fa] = useState<boolean | null>();


  const fetchUser = () => {
    const fetchUser = axios.get("http://192.168.8.130:3003/user/me", {withCredentials: true})
    fetchUser.then((responce)=>{
        if (responce.status === 200){
            const fetchedUser = responce.data;
            const user: User = {
                id: fetchedUser.id,
                username: fetchedUser.name,
                image: fetchedUser.image
            } 
            SetUSer(user);
            console.log(User?.username)
        }
    })
    .catch((err)=>{
        console.log(err);
    })
}

  const handleToggle = (isToggled: boolean) => {
    setShowPopup(isToggled);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };
  const handleTfaStatus = async () => {
    try {
      const response = await axios.get('http://192.168.8.130:3003/2fa/status');
      setTfaEnabled(response.data.enabled);
    } catch (error) {
      console.error('Failed to retrieve TFA status:', error);
    }
  };
  const handleDeleteAccount = async () => {
    try {
      const response = await axios.delete('http://192.168.8.130:3003/account/delete');
      console.log('Account deleted successfully');
    } catch (error) {
        console.error('Failed to delete account:', error);
      }
    };
    const post2faData = async () => {
      try {
        const response = await axios.post('http://192.168.8.130:3003/2fa/validate', { code: dfaCode }, { withCredentials: true });
        console.log('2fa rsp :> ', response.data);
        if (response.data) {
          close();
        } else {
          console.log('Invalid 2FA code');
        }
        setTemp(!tempFA);
      } catch (error) {
        console.error('Error during 2FA validation:', error);
      }
    };
    const handleNameUpdate = async () => {
      if (newUserName) {
        try {
          const response = await axios.post('http://192.168.8.130:3003/user/modify_name', { data: newUserName }, { withCredentials: true });
          console.log(response);
          alert('Name updated successfully');
          SetNewUserName('');
          setIsUsernameValid(true);
          fetchUser();
        } catch (error) {
          console.error(error);
          setIsUsernameValid(false);
        }
      }
    };
      useEffect(()=>{            
        const checkis2FA = () =>{
            axios.get('http://192.168.8.130:3003/2fa/status', {withCredentials: true}).then((rsp)=>{
                Set2Fa(rsp.data)
            })
        }
        fetchUser();
        checkis2FA();
    },[])
        useEffect(() => {
          handleTfaStatus();
  }, []);

  return (
    <div className="Settings-Container">
      <div className="tfa" />
      <h2>When enabled, Two-Factor Authentication adds an extra layer of security to your online account.</h2>
      <SwitchButton onToggle={handleToggle} />
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <button onClick={handleClosePopup}>Close</button>
            <h2>Scan with Google Authenticator</h2>
            <img className="qr_code" src="http://192.168.8.130:3003/2fa/generate" alt="QR Code" />
            <label htmlFor="code" className="SFAL"></label>
            <input
              className="SFA"
              type="input"
              name="code"
              placeholder={isUsernameValid ? "Entre the code" : "Invalid Username"}
              required
              value={dfaCode}
              onChange={(e) => {
                setDfaCode(e.target.value);
              }}
            />
            <button className='qr_btn' onClick={post2faData}>Submit</button>
          </div>
        </div>
      )}
      <div className="change-name" />
      <h2>Choose your own unique name handle and challenge your Friends with a new look!</h2>
      <input
        type="text"
        id="usernameInput"
        placeholder={isUsernameValid ? "Change Username" : ""}
        value={newUserName} 
        required
        onChange={(e) => {
          SetNewUserName(e.target.value);
          setIsUsernameValid(true);
        }}
      />
      <button className='nickname' onClick={handleNameUpdate}>Validate</button>
      <div className="change-background" onClick={() => handleNameUpdate()}/>
      <h2>Choose your own unique background and make your Profile with a new look!</h2>
      <div className="delete-account"></div>
      <h2>Are you sure you want to delete your account?</h2>
      <SwitchButton onToggle={handleDeleteAccount}/>
      {/* onClick={handleDeleteAccount} className="delete-button" */}
    </div>
  );
};

export default Settings;
