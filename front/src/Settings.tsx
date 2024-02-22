import React, { useState, useEffect } from 'react';
import axios from "axios";
import SwitchButton from './SwitchButton';
import './Settings.css';
import toast from 'react-hot-toast';


interface User {
  id: number,
  name: string,
  image: string
  login: string;
}


const Settings = () => {
  const [newUserName, setNewUserName] = useState<string>("");
  const [user, setUser] = useState<User | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [dfaCode, setDfaCode] = useState<string>("");
  const [tfaEnabled, setTfaEnabled] = useState<boolean>(false);
  const [isUsernameValid, setIsUsernameValid] = useState<boolean>(true);
  const [avatar, setAvatar] = useState<FormData | null>(null);

  const fetchUser = () => {
    axios.get(process.env.REACT_APP_backURL+"/user/me", { withCredentials: true })
      .then((response) => {
        if (response.status === 200) {
          const fetchedUser = response.data;
          setUser(fetchedUser);
          if (fetchedUser.is2FA) {
            setTfaEnabled(true);
          }
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleToggle = (isToggled: boolean) => {
    setShowPopup(isToggled);
    if (!isToggled) {
      disableTwoFactorAuth();
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const handleTfaStatus = async () => {
    try {
      const response = await axios.get(process.env.REACT_APP_backURL+'/2fa/status', {
        withCredentials: true,
      });
      const is2FA = response.data;
      setTfaEnabled(is2FA);
    } catch (error) {
      console.error('Failed to retrieve TFA status:', error);
    }
  };

  const enableTwoFactorAuth = async () => {
    try {
      await axios.post(process.env.REACT_APP_backURL+'/2fa/status', { is2FA: true }, { withCredentials: true });
      setTfaEnabled(true);
      handleClosePopup();
    } catch (error) {
      console.error('Error enabling 2FA:', error);
    }
  };

  const disableTwoFactorAuth = async () => {
    try {
      await axios.post(process.env.REACT_APP_backURL+'/2fa/status', { is2FA: false }, { withCredentials: true });
      setTfaEnabled(false);
    } catch (error) {
      console.error('Error disabling 2FA:', error);
    }
  };

  const post2faData = async () => {
    try {
      const response = await axios.post(process.env.REACT_APP_backURL+'/2fa/validate', { code: dfaCode }, { withCredentials: true });
      if (response.data) {
        enableTwoFactorAuth();
      } else {
        toast.error('Invalid 2FA code');
      }
    } catch (error) {
      console.error('Error during 2FA validation:', error);
    }
  };

  const handleNameUpdate = async () => {
    if (newUserName.trim() !== '') {
      if (newUserName.length >= 5 && /^[a-zA-Z]+$/.test(newUserName) && !/\s/.test(newUserName)) {
        try {
          const response = await axios.post(process.env.REACT_APP_backURL+'/user/modify_name', { data: newUserName }, { withCredentials: true });
          if (response.data === 'Username already exists') {
            toast.error('Username already exists');
          } else {
            toast.success('Name updated successfully');
            setNewUserName('');
            setIsUsernameValid(true);
            fetchUser();
          }
        } catch (error) {
          console.error(error);
          setIsUsernameValid(false);
        }
      } else {
        toast.error('Username should contain only characters, have a length of at least 5 characters, and should not contain white spaces');
      }
    } else {
      toast.error('Username cannot be empty');
    }
  };
  
  
  
  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files){
      let data = new FormData()
      data.append('photo', e.target.files[0], e.target.files[0].name)
      if(e.target.files[0].size > 10000000){
        toast.error("Image size should be less than 10MB");
        return;}
      else if (e.target.files[0].type !== "image/jpeg" && e.target.files[0].type !== "image/png") {
        toast.error("Image should be in .jpeg or .png format");
        return;
      }
      else
        setAvatar(data);

    }
  };

  const handleImageUpdate = () => {
    if (avatar){
      axios.post(process.env.REACT_APP_backURL+'/user/modify_avatar', avatar, { withCredentials: true })
        .then((rsp) => {
          console.log(rsp);
          toast.success('Profile update succes');
          const fileInput = document.getElementById('imageInput') as HTMLInputElement;
          if (fileInput) {
            fileInput.value = '';
          }
        })
        .catch((error) => {
          console.error('Error updating image:', error);
          toast.error('Profile update failed:', error);

        });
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
            <img className="qr_code" src={process.env.REACT_APP_backURL+"/2fa/generate"} alt="QR Code" />
            <label htmlFor="code" className="SFAL"></label>
            <input
              className="SFA"
              type="input"
              name="code"
              placeholder={isUsernameValid ? "Enter the code" : "Invalid Username"}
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
      <h2>Choose your own unique user name !</h2>
      <input
        type="text"
        id="usernameInput"
        placeholder={isUsernameValid ? "Change Username" : ""}
        value={newUserName}
        required
        onChange={(e) => {
          setNewUserName(e.target.value);
          setIsUsernameValid(true);
        }}
      />
      <button className='nickname' onClick={handleNameUpdate}>Validate</button>
      <div className="change-img"/>
        <h2 className='Afont'>Change your Avatar</h2>
        <h2>Choose your own unique profile image and make your Profile with a new look!</h2>
        <input id="imageInput" className='upimg' type="file" accept="image/*" onChange={handleImage} />
        <button className='userimg' onClick={handleImageUpdate}>Upload</button>
      </div>
  );
};

export default Settings;
