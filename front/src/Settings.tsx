import React, { useState, useEffect } from 'react';
import axios from "axios";
import SwitchButton from './SwitchButton';
import './Settings.css';

interface User {
  id: number,
  name: string,
  image: string
  login: string;
}

type PopupProps = {
  close: () => void;
}

const Settings = ({ close }: PopupProps) => {
  const [newUserName, setNewUserName] = useState<string>("");
  const [user, setUser] = useState<User | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [dfaCode, setDfaCode] = useState<string>("");
  const [tfaEnabled, setTfaEnabled] = useState<boolean>(false);
  const [isUsernameValid, setIsUsernameValid] = useState<boolean>(true);

  const fetchUser = () => {
    axios.get("http://localhost:3003/user/me", { withCredentials: true })
      .then((response) => {
        if (response.status === 200) {
          const fetchedUser = response.data;
          setUser(fetchedUser);
          setTfaEnabled(fetchedUser.is2FA);
          console.log(user?.name);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleToggle = (isToggled: boolean) => {
    setShowPopup(isToggled);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const handleTfaStatus = async () => {
    try {
      const response = await axios.get('http://localhost:3003/2fa/status', {
        withCredentials: true,
      });
      const is2FA = response.data.is2FA; // Assuming response.data contains the is2FA property
      setTfaEnabled(is2FA);
      console.log('2FA Status:', is2FA);
    } catch (error) {
      console.error('Failed to retrieve TFA status:', error);
    }
  };

  const handleLogout = () => {
    axios.get('http://localhost:3003/user/logout', { withCredentials: true })
      .then((response) => {
        if (response.status === 200) {
          localStorage.setItem('Logged', 'false');
          localStorage.setItem('show', 'true');
          window.location.reload();
        }
      })
      .catch((error) => {
        if (error.code === "ERR_BAD_REQUEST") {
          localStorage.setItem('Logged', 'false');
          localStorage.setItem('show', 'true');
          window.location.reload();
        }
        console.log(error);
      });
  };

  const handleDeleteAccount = async () => {
    try {
      await axios.post('http://localhost:3003/user/delete_user', null, {
        withCredentials: true,
      });
      console.log('Account deleted successfully');
      handleLogout();
    } catch (error) {
      console.error('Failed to delete account:', error);
    }
  };

  const post2faData = async () => {
    try {
      const response = await axios.post('http://localhost:3003/2fa/validate', { code: dfaCode }, { withCredentials: true });
      console.log('2fa rsp :> ', response.data);
      if (response.data) {
        await axios.post('http://localhost:3003/2fa/status', { is2FA: true }, { withCredentials: true });
        setTfaEnabled(true);
        handleClosePopup();
      } else {
        console.log('Invalid 2FA code');
      }
    } catch (error) {
      console.error('Error during 2FA validation:', error);
    }
  };

  const handleNameUpdate = async () => {
    if (newUserName) {
      try {
        const response = await axios.post('http://localhost:3003/user/modify_name', { data: newUserName }, { withCredentials: true });
        console.log(response);
        alert('Name updated successfully');
        setNewUserName('');
        setIsUsernameValid(true);
        fetchUser();
      } catch (error) {
        console.error(error);
        setIsUsernameValid(false);
      }
    }
  };

  useEffect(() => {
    fetchUser();
    handleTfaStatus();
  }, []);

  return (
    <div className="Settings-Container">
      <div className="tfa" />
      <h2>When enabled, Two-Factor Authentication adds an extra layer of security to your online account.</h2>
      <SwitchButton onToggle={handleToggle} enabled={tfaEnabled} />
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <button onClick={handleClosePopup}>Close</button>
            <h2>Scan with Google Authenticator</h2>
            <img className="qr_code" src="http://localhost:3003/2fa/generate" alt="QR Code" />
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
    </div>
  );
};

export default Settings;
