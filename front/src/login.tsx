import axios from 'axios';
import React, { Dispatch, useEffect } from 'react';
import { Link, redirect } from 'react-router-dom';
import './App.css';
// import {Cookies} from 'react-cookie'


function Login({isLogged, setIsLogged}: {isLogged: boolean, setIsLogged: Dispatch<boolean>}): JSX.Element {
  const handleLogin = () => {
      window.location.href = 'http://localhost:3003/auth/42';
      localStorage.setItem('Logged', 'true')
  };

  useEffect(()=>{

    const showDelayedElements = () => {
      const elements1 = document.querySelectorAll('.hiddenElement');
      const elements2 = document.querySelectorAll('.firstGrp');
      const elements3 = document.querySelectorAll('.secGrp');
      const elements4 = document.querySelectorAll('.Grp');

      setTimeout(() => {
        elements4.forEach((element) => {
          (element as HTMLElement).style.opacity = '1'; // Show the element by changing its opacity
          (element as HTMLElement).style.visibility = 'visible'; // Make the element visible
        });
      }, 1200); // Apply a 2000ms (2 seconds) delay for elements with class 'hiddenElement
      setTimeout(() => {
        elements1.forEach((element) => {
          (element as HTMLElement).style.opacity = '1'; // Show the (element as HTMLElement) by changing its opacity
          (element as HTMLElement).style.visibility = 'visible'; // Make the element visible
        });
      }, 1700); // A(element as HTMLElement)2000ms (2 seconds) delay for elements with class 'hiddenElement'

      setTimeout(() => {
        elements2.forEach((element) => {
          (element as HTMLElement).style.opacity = '1'; // Show the element by changing its opacity
          (element as HTMLElement).style.visibility = 'visible'; // Make the element visible
        });
      }, 2700); // Apply a 4000ms (4 seconds) delay for elements with class 'firstGrp'

      setTimeout(() => {
        elements3.forEach((element) => {
          (element as HTMLElement).style.opacity = '1'; // Show the element by changing its opacity
          (element as HTMLElement).style.visibility = 'visible'; // Make the element visible
        });
      }, 3700);
    };

    const getLoggedstatus = async () => {
      axios.get("http://localhost:3003/auth/check", {withCredentials: true})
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
    <div className="parent">
      <div className="div1 Grp"></div>
      <div className="div2 secGrp"> </div>
      <div className="div3"> </div>
      <div className="div4 secGrp"> </div>
      <div className="div5 secGrp"> </div>
      <div className="div6 Grp"> </div>
      <div className="div7 firstGrp"> </div>
      <div className="div8"> <div className="logo"></div>
      <div className="login">
        <button onClick={handleLogin}></button>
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
