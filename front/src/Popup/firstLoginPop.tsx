import axios from "axios";
import 'animate.css';
import { type } from "os";
import React, { ChangeEvent, useEffect, useState, useTransition } from "react";
import './firstLoginPop.css';
import User from '../Game'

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
const FirstPop = ({close}:PopupProps)=>{
    const [newUserName, SetNewUserName] = useState<string>("");
    const [isFirstLogin, SetisFirstLogin] = useState<boolean>();
    const [dfa, Set2Fa] = useState<boolean | null>();
    const [User, SetUSer] = useState<User | null>();
    const [dfaCode, setdfaCode] = useState<string>("")
    const [avatar, setAvatar] = useState<FormData|null>(null)
    const [tempFA, setTemp] = useState<boolean>(true);

    const fetchUser = () => {
        const fetchUser = axios.get("http://localhost:3003/user/me", {withCredentials: true})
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

        const submit = async () => {
            // console.log('**',isFirstLogin)
            const rsp = await axios.post('http://localhost:3003/user/isFirstLog', {},
            {withCredentials: true})
            SetisFirstLogin(false)
            if (newUserName !== ""){
                axios.post('http://localhost:3003/user/modify_name', {data:newUserName}, {withCredentials: true}).then((rsp)=>{
                    console.log(rsp)
                })
            }
        }
        const change2faState = () => {
            axios.post('http://localhost:3003/2fa/status', { is2FA: !dfa}, {withCredentials: true})
            Set2Fa(!dfa);
            setTemp(!tempFA);
        }
        const post2faData = async () => {
            await axios.post('http://localhost:3003/2fa/validate', {code :dfaCode}, {withCredentials: true})
            .then((rsp)=>{
                console.log('2fa rsp :> ', rsp.data)
                if (rsp.data === true)
                    close();
                setTemp(!tempFA);
            });
        }
        const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
            if (e.target.files){
                let data = new FormData()
                data.append('photo', e.target.files[0], e.target.files[0].name)
                console.log(data);
                setAvatar(data)
                console.log(avatar)
                console.log(User?.image);
            }
        }
        const handleImageUpdate = () => {
            if (avatar){
                console.log('-*-*-0',avatar)

                axios.post('http://localhost:3003/user/modify_avatar', avatar, {withCredentials: true}).then((rsp)=>{
                    console.log(rsp)
                })
            }
        }
        const handleNameUpdate = () => {
            if (newUserName) {
              axios.post('http://localhost:3003/user/modify_name', { data: newUserName }, { withCredentials: true }).then((rsp) => {
                console.log(rsp);
                // If you want to update the User state with the new username, you can call fetchUser again.
                fetchUser();
              })
              .catch((err) => {
                console.log(err);
              });
            }
          }
          
    useEffect(()=>{            
        const checkIsFirstLog = async () =>{
            const rsp = await axios.get('http://localhost:3003/user/isFirstLog', 
            {withCredentials: true})
            SetisFirstLogin(rsp.data)
        }
        const checkis2FA = () =>{
            axios.get('http://localhost:3003/2fa/status', {withCredentials: true}).then((rsp)=>{
                Set2Fa(rsp.data)
            })
        }
        fetchUser();
        checkis2FA();
        checkIsFirstLog();
    },[])

    useEffect(() => {
        console.log("=>" + tempFA);
        // if()
    },[dfa])
    return (
        <div className="Popup-parent">
            <p> HdsaII </p>
            <div className="Popup-content">
          <button> 
            <img className="OGimg" alt="Avatar" src={User?.image} style={{width: 100, height:100}}/> 
          </button> 
          <br/> <br/>
          <label htmlFor="SUI" className="SetUserImg">Choose File</label>
          <input type="file" id="SUI" onChange={handleImage} />
          <button> 
            <img className="ConfirmBtn" alt="Upload" onClick={handleImageUpdate}/> 
          </button>
          <button> 
            <img className="Set2FA" onClick={change2faState}/>
            {isFirstLogin ? (
                (tempFA === false) ? (
                    <div className="FA_pop">
                    <div className="">
                        <img className="greetfa"/>
                        {/* <p>Scan the QR code below:</p> */}
                        <img className="qr_code" src="http://localhost:3003/2fa/generate" alt="QR Code" />
                        <label htmlFor="code" className="SFAL"></label>
                        <input className="SFA"
                        type="input"
                        name="code"
                        placeholder="Enter your code"
                        required
                        value={dfaCode}
                        onChange={(e) => {
                            setdfaCode(e.target.value);
                        }}
                        />
                        <button>
                            <img className="ActivateBtn" alt="Activate" onClick={post2faData}/>
                        </button>
                    </div>
                    </div>
                ) : null
                ) : null}

          </button>
          <div className="Name_Parent">
            <label htmlFor="name" className="SUNL"></label>
            <input 
              value={newUserName} 
              type="input" 
              className="SUN" 
              placeholder="Set New UserName" 
              name="name" 
              required 
              onChange={(e) => SetNewUserName(e.target.value)} 
            />
            <br/><br/>
            <input type="input" className="SUN" placeholder="Set Your Bio" name="name" />
            <label htmlFor="name" className="SUNL"></label>
          </div>
        
          <button onClick={() => handleNameUpdate()}> 
            <img className="Proceed"/> 
          </button>
          </div>
        </div>
      );
//     return (        
//             <div className="popup-overlay">
//         <div className="popup-content">
//     <img className="img" src={User?.image} alt="User Image" />
//     {/* console.log(User.image); */}

//     {/* <h2>Welcome!</h2> */}
//       {/* <QRCode value="https/://your-website-url.com" />    */}
//       <button className="button-64" onClick={change2faState}>2FA</button>

//     {/* <p>Additional information or labels can go here.</p> */}
//     <label>Update ur avatar:</label>
//     <input className="button-64" type="file" onChange={handleImage}/>
//     <br></br>
//     <button onClick={handleImageUpdate}>Upload</button>
//     <br></br>
//     <br></br>
    // <label>New Username: <br></br></label>
    // <input
    // value={newUserName}
    // onChange={(e)=>{
    //     SetNewUserName(e.target.value)
    // }}
//     />
//     <br></br>
//       <button className="button-64" onClick={()=>{
//           submit()
//           handleImageUpdate()}}>Submit</button>

//     </div>
//     </div>
// )
}


export default FirstPop;