import axios from 'axios';
import React, { Dispatch, useEffect } from 'react';
import './App.css';
// import {Cookies} from 'react-cookie'


function Login({isLogged, setIsLogged}: {isLogged: boolean, setIsLogged: Dispatch<boolean>}): JSX.Element {
  const handleLogin = () => {
      window.location.href = process.env.REACT_APP_backURL+'/auth/42';
      localStorage.setItem('Logged', 'true')
  };

  useEffect(()=>{

    const showDelayedElements = () => {
      const elements1 = document.querySelectorAll('.hiddenElement');
      const elements2 = document.querySelectorAll('.firstGrp');
      const elements3 = document.querySelectorAll('.secGrp');
      const elements4 = document.querySelectorAll('.Grp');
      const elements5 = document.querySelectorAll('.div8');
      setTimeout(() => {
        elements5.forEach((element) => {
          (element as HTMLElement).style.opacity = '1'; 
          (element as HTMLElement).style.visibility = 'visible'; 
        });
      }, 4350);
      setTimeout(() => {
        elements4.forEach((element) => {
          (element as HTMLElement).style.opacity = '1'; 
          (element as HTMLElement).style.visibility = 'visible'; 
        });
      }, 1250); 
      setTimeout(() => {
        elements1.forEach((element) => {
          (element as HTMLElement).style.opacity = '1';
          (element as HTMLElement).style.visibility = 'visible';
        });
      }, 1750);

      setTimeout(() => {
        elements2.forEach((element) => {
          (element as HTMLElement).style.opacity = '1'; 
          (element as HTMLElement).style.visibility = 'visible';
        });
      }, 2500);

      setTimeout(() => {
        elements3.forEach((element) => {
          (element as HTMLElement).style.opacity = '1';
          (element as HTMLElement).style.visibility = 'visible'; 
        });
      }, 3050);
    };

    const getLoggedstatus = async () => {
      axios.get(process.env.REACT_APP_backURL+"/auth/check", {withCredentials: true})
      .then((responce)=>{
        if (responce.data.status === 200){
          setIsLogged(true)
        }else{}
      })
    }
    showDelayedElements();
    getLoggedstatus();
  },[]);

  return (
    <div className="loginParent">
      <div className="div1 Grp"></div>
      <div className="div2 secGrp"> </div>
      <div className="div3"> </div>
      <div className="div4 secGrp"> </div>
      <div className="div5 secGrp"> </div>
      <div className="div6 Grp"> </div>
      <div className="div7 firstGrp"> </div>
      <div className="div8"> <div className="logo"></div>
      <div className="login">
        <button className='loginButton' onClick={handleLogin}></button>
      </div> </div>
      <div className="div9 hiddenElement"> </div>
      <div className="div10 Grp"> </div>
      <div className="div11 Grp"> </div>
      <div className="div12 firstGrp"> </div>
      <div className="div13 firstGrp"> </div>
      <div className="div14 firstGrp"> </div>
      <div className="div15 hiddenElement"> </div>
      <div className="div16 hiddenElement"> </div>
      <div className="div17 hiddenElement"> </div>
</div>
  );
}

export default Login;