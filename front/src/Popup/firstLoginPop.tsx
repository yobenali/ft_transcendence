import axios from "axios";
// import 'animate.css';
import { type } from "os";
import React, { ChangeEvent, useEffect, useState, useTransition } from "react";
import './firstLoginPop.css';
import exitBtn from '../Buttons/exitBtn.png';
import User from '../Game'
import toast from 'react-hot-toast';

interface User {
    id: number,
    username: string,
    image:string
}

// const FirstPop:React.FC<{close:()=>void}> = ({close})=>{
//      OR
type PopupProps = {
    close:()=>void;
}
// const FirstPop:React.FC<PopupProps> = ({close})=>{
//      OR
function FirstPop({ close, isFirstLogin }: PopupProps){
    const [newUserName, SetNewUserName] = useState<string>("");
    const [newUserbio, SetNewUserBio] = useState<string>("");
    // const [isFirstLogin, SetisFirstLogin] = useState<boolean>();
    const [dfa, Set2Fa] = useState<boolean | null>();
    const [User, SetUSer] = useState<User | null>();
    const [dfaCode, setdfaCode] = useState<string>("")
    const [avatar, setAvatar] = useState<FormData|null>(null)
    const [tempFA, setTemp] = useState<boolean>(true);

    const fetchUser = () => {
        const fetchUser =  axios.get(process.env.REACT_APP_backURL+"/user/me", {withCredentials: true})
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

        // const submit = async () => {
        //     // console.log('**',isFirstLogin)
        //     const rsp = await axios.post(process.env.REACT_APP_backURL+'/user/isFirstLog', {},
        //     {withCredentials: true})
        //     SetisFirstLogin(false)
        //     if (newUserName !== ""){
        //         axios.post(process.env.REACT_APP_backURL+'/user/modify_name', {data:newUserName}, {withCredentials: true}).then((rsp)=>{
        //             console.log(rsp)
        //         })
        //     }
        // }
        // const change2faState = () => {
        //     axios.post(process.env.REACT_APP_backURL+'/2fa/status', { is2FA: !dfa}, {withCredentials: true})
        //     Set2Fa(!dfa);
        //     setTemp(!tempFA);
        // }
        // const post2faData = async () => {
        //     await axios.post(process.env.REACT_APP_backURL+'/2fa/validate', {code :dfaCode}, {withCredentials: true})
        //     .then((rsp)=>{
        //         console.log('2fa rsp :> ', rsp.data)
        //         if (rsp.data === true)
        //             close();
        //         setTemp(!tempFA);
        //     });
        // }
        const handlefirststate = async () => {
            try {
                const rsp = await axios.post(process.env.REACT_APP_backURL+'/user/isFirstLog', {}, { withCredentials: true });
                console.log(rsp);
            } catch (error) {
                console.error('Error:', error);
            }
        }
        

        const handlesubmit = () => {
            handleNameUpdate();
            handleImageUpdate();
            handleBioUpdate();
            handlefirststate();
            
            close();
        }

        const handleBioUpdate = () => {
            axios.post(process.env.REACT_APP_backURL+'/user/bio', { bio : newUserbio }, { withCredentials: true })
            .then((rsp) => {
                console.log(rsp);
            })
        }
        const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
            if (e.target.files){
                let data = new FormData()
                data.append('photo', e.target.files[0], e.target.files[0].name)
                console.log(data);
                if(e.target.files[0].size > 10000000){
                    toast.error("Image size should be less than 10MB");
                    return;}
                  else if (e.target.files[0].type !== "image/jpeg" && e.target.files[0].type !== "image/png") {
                    toast.error("Image should be in .jpeg or .png format");
                    return;
                  }
                  else
                    setAvatar(data)
                console.log(avatar)
                console.log(User?.image);
            }        }
        const handleImageUpdate = () => {
            if (avatar){
                console.log('-*-*-0',avatar)

                axios.post(process.env.REACT_APP_backURL+'/user/modify_avatar', avatar, {withCredentials: true}).then((rsp)=>{
                    console.log(rsp)
                })
            }
        }
        const handleNameUpdate = () => {
            if (newUserName) {
              axios.post(process.env.REACT_APP_backURL+'/user/modify_name', { data: newUserName }, { withCredentials: true }).then((rsp) => {
                console.log(rsp);
                fetchUser();
              })
              .catch((err) => {
                console.log(err);
              });
            }
          }
          
    useEffect(()=>{            
        // const checkIsFirstLog = async () =>{
        //     const rsp = await axios.get('http://192.168.8.130:3003/user/isFirstLog', 
        //     {withCredentials: true})
        //     SetisFirstLogin(rsp.data)
        // }
        const checkis2FA = () =>{
            axios.get(process.env.REACT_APP_backURL+'/2fa/status', {withCredentials: true}).then((rsp)=>{
                Set2Fa(rsp.data)
            })
        }
        fetchUser();
        checkis2FA();
        // checkIsFirstLog();
    },[])

    useEffect(() => {
        // console.log("=>" + tempFA);
        // if()
    },[dfa])
    return (
        <div className="FirstLogBg">
          <div className="FL-Container">
            {/* when close isFirstLog should change state*/}
            <div className="Log_exit" onClick={() => close()}>
            <img src={exitBtn} alt="" className="Log_exit" />
            </div>
            <div className="User_Img_Container">
              <input
                type="file"
                id="User_ImgInput"
                className="User_ImgInput"
                style={{ display: "none" }}
                accept="image/*"
                onChange={handleImage}
              />
              <label htmlFor="User_ImgInput">
                <img
                  className="User_Img"
                  alt="Avatar"
                  src={User?.image}
                  style={{ width: 75, height: 75, cursor: "pointer" }}
                />
              </label>
            </div>
            <div className="User_Name_Container">
            <input 
                value={newUserName} 
                type="input" 
                className="u_name" 
                placeholder="Set New UserName" 
                name="name" 
                required 
                onChange={(e) => SetNewUserName(e.target.value)} 
            />
            </div>
            <div className="User_Bio_Container">
            <input 
                value={newUserbio} 
                type="input" 
                className="u_bio" 
                placeholder="Set New User bio" 
                name="bio" 
                required 
                onChange={(e) => SetNewUserBio(e.target.value)} 
            />
            </div>
            <button aria-label="OM" className="Set_Data" onClick={handlesubmit}>
            Proceed 
            </button>
          </div>
        </div>
      );
      
      
      
      
      
    // return (
    //     <div className="Popup-parent">
    //         <div className="Popup-content">
    //       <button> 
    //         <img className="OGimg" alt="Avatar" src={User?.image} style={{width: 100, height:100}}/> 
    //       </button> 
    //       <br/> <br/>
    //       <label htmlFor="SUI" className="SetUserImg">Choose File</label>
    //       <input type="file" id="SUI" onChange={handleImage} />
    //       <button> 
    //         <img className="ConfirmBtn" alt="Upload" onClick={handleImageUpdate}/> 
    //       </button>
    //       <button> 
    //         <img className="Set2FA" onClick={change2faState}/>
    //         {isFirstLogin ? (
    //             (tempFA === false) ? (
    //                 <div className="FA_pop">
    //                 <div className="">
    //                     <img className="greetfa"/>
    //                     {/* <p>Scan the QR code below:</p> */}
    //                     <img className="qr_code" src=process.env.REACT_APP_backURL+"/2fa/generate" alt="QR Code" />
    //                     <label htmlFor="code" className="SFAL"></label>
    //                     <input className="SFA"
    //                     type="input"
    //                     name="code"
    //                     placeholder="Enter your code"
    //                     required
    //                     value={dfaCode}
    //                     onChange={(e) => {
    //                         setdfaCode(e.target.value);
    //                     }}
    //                     />
    //                     <button>
    //                         <img className="ActivateBtn" alt="Activate" onClick={post2faData}/>
    //                     </button>
    //                 </div>
    //                 </div>
    //             ) : null
    //             ) : null}

    //       </button>
    //       <div className="Name_Parent">
    //         <label htmlFor="name" className="SUNL"></label>
    //         <input 
    //           value={newUserName} 
    //           type="input" 
    //           className="SUN" 
    //           placeholder="Set New UserName" 
    //           name="name" 
    //           required 
    //           onChange={(e) => SetNewUserName(e.target.value)} 
    //         />
    //         <br/><br/>
    //         <input type="input" className="SUN" placeholder="Set Your Bio" name="name" />
    //         <label htmlFor="name" className="SUNL"></label>
    //       </div>
        
    //       <button onClick={() => handleNameUpdate()}> 
    //         <img className="Proceed"/> 
    //       </button>
    //       </div>
    //     </div>
    //   );

}


export default FirstPop;