import axios from "axios";
import React, {useState} from "react";
import './TWOFAPop.css';
import exitBtn from '../Buttons/exitBtn.png';
import toast from "react-hot-toast";


const checkFavalid = async (code: string, ClosePop) => {
    console.log('code :> ', code);
    await axios.post(process.env.REACT_APP_backURL+'/2fa/validate', {code: code}, {withCredentials: true}).then((rsp)=>{
        console.log('2fa rsp :> ', rsp.data)
        if (rsp.data === true){
            toast.success('Welcome!');
            ClosePop(false);
        }
        else
        toast.error('Invalid 2FA code');
});

}


function TWOFAPop(ClosePop, TwoFapop) {
    const [code, setCode] = useState<string>("");
    return (
        <div className="FABg">
            <div className="FAContainer">
                <h3>Please input your auth code</h3>
                {/* <p>Two Factor Authentication is enabled on your account. Please enter the code from your authenticator app.</p> */}
                <input type="text" className="InputFa" placeholder="Enter code" onChange={(e)=>setCode(e.target.value)}/>
                <button onClick={()=>checkFavalid(code,ClosePop)}>Submit</button>
            </div>
        </div>
    )
}

export default TWOFAPop;