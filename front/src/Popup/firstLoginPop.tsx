import axios from "axios";
import { type } from "os";
import React, { ChangeEvent, useEffect, useState } from "react";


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
    const [dfaCode, setdfaCode] = useState<string>("")
    const [avatar, setAvatar] = useState<FormData|null>(null)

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
        }
        const post2faData = async () => {
            await axios.post('http://localhost:3003/2fa/validate', {code :dfaCode}, {withCredentials: true})
            .then((rsp)=>{
                console.log('2fa rsp :> ',typeof rsp.data)
                if (rsp.data === true)
                    close()
            })
        }
        const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
            if (e.target.files){
                let data = new FormData()
                data.append('photo', e.target.files[0], e.target.files[0].name)
                console.log(data);
                setAvatar(data)
                console.log(avatar)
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
        checkis2FA();
        checkIsFirstLog();
    },[])
if (!isFirstLogin){
    if (dfa === true && localStorage.getItem('show') === "true"){
        return (
            <div className="popup-overlay">
            <div className="popup-content">

            <h1>2fa Validation</h1>
            <p>Scan the QR code below:</p>
            <img src="http://localhost:3003/2fa/generate"/>
            <label></label>
            <input 
                value={dfaCode}
                onChange={(e)=>{
                    setdfaCode(e.target.value)
                }}
            />
            <button onClick={()=>{
               post2faData() }}>Submit</button>
            </div>
            </div>
        )
    }else
        return null
}else{

    return (        
        <div className="popup-overlay">
    <div className="popup-content">
    <h2>Welcome!</h2>
      {/* <QRCode value="https://your-website-url.com" /> */}   
      <button onClick={change2faState}>2fa</button>

    <p>Additional information or labels can go here.</p>
    <label>Update ur avatar:</label>
    <input type="file" onChange={handleImage}/>
    <br></br>
    {/* <button onClick={handleImageUpdate}>Upload</button> */}
    <br></br>
    <br></br>
    <label>New Username:</label>
    <input
    value={newUserName}
    onChange={(e)=>{
        SetNewUserName(e.target.value)
    }}
    />
    <br></br>
      <button onClick={()=>{
          submit()
          handleImageUpdate()
    }}>Submit</button>

    </div>
    </div>
)}

}

export default FirstPop;