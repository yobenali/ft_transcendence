import axios from "axios";
import React, {useState} from "react";
import './2fa.css';
import exitBtn from '../Buttons/exitBtn.png';
import toast, { Toaster } from 'react-hot-toast';


const checkFavalid = async (code: string, close:()=>{}) => {
    console.log('code :> ', code);
    await axios.post(process.env.REACT_APP_backURL+'/2fa/validate', {code: code}, {withCredentials: true}).then((rsp)=>{
        console.log('2fa rsp :> ', rsp.data)
        if (rsp.data === true){
            localStorage.setItem('2facheck', true);
            
            toast.success('Welcome!');
            close(false);
        }
        else
            toast.error('Invalid 2FA code');
});

}


function TWOFAPop({close}) {
    const [code, setCode] = useState<string>("");
    return (
        <div className="FABg">
            <Toaster position="top-center" toastOptions={{ style: { zIndex: 9999 } }} />
            <div className="FAContainer">
                <h3>Please input your auth code</h3>
                {/* <p>Two Factor Authentication is enabled on your account. Please enter the code from your authenticator app.</p> */}
                <input type="text" className="InputFa" placeholder="Enter code" onChange={(e)=>setCode(e.target.value)}/>
                <button onClick={()=>checkFavalid(code,close)}>Submit</button>
            </div>
        </div>
    )
}

export default TWOFAPop;