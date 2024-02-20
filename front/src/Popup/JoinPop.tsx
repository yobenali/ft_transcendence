import React, {useState} from "react";
import './JoinPop.css';
import exitBtn from '../Buttons/exitBtn.png'
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";



function JoinPOP({ClosePop}){
    const [SearchBool, setSearchBool] = useState(false);
    const [Search, setSearch] = useState('');
    const [Code, setCode] = useState("");
    const [grpName, setGrpName] = useState("");

    const handleSearch = (e) => {
        const formData = new FormData();
        console.log(grpName);
        console.log(Code);
        // const formData = new FormData();
        formData.append('grpName',grpName);
        formData.append('code', Code);
       const reso = axios.post(process.env.REACT_APP_backURL+'/chat/join_channel', {grpName:grpName , code:Code}, {withCredentials: true})
       reso.then((resp) => {
        if (resp.status === 201){
            console.log(resp.data);
            if (resp.data === "No Channel found"){
                toast.error("No Channel Found");
            }
            else if (resp.data === "Error in code")
                toast.error("Wrong Password")
            else if (resp.data === "Private grp"){
                    toast.error("Private Group! ask Admins to add you.")
                }
            else{
                toast.success("Channel Joined")
                ClosePop(false);}
    }})
    }
    const handleKeydown = (e) => {
        if (e.key === 'Enter') {
            handleSearch(e);
        }
    }

    const handleClick = () => {
        setSearchBool(true);
    }
    return (
        <div className="JoinBg">
          <Toaster position="top-center" toastOptions={{ style: { zIndex: 9999 } }} />
            {/* <p>THINKKNKNFASNFKLSDN</p> */}
            <div className="JoinContainer">
                <div className="exitBtn" onClick={() => {ClosePop(false)}}> <img className="exitBtn" src={exitBtn} alt="exitBtn" /></div>
                <input  placeholder="Search For Group" type="text" className="Search" onChange={(e) => {setGrpName(e.target.value)}} />
                <input  placeholder="Enter passcode (empty if public)" type="password" className="Password" onChange={(e) => {setCode(e.target.value)}}/>
                <div className="SearchBtnContainer">
                    <div className="SearchBtn" onClick={handleSearch}>Search</div>
                    </div>
                {SearchBool? (
                    <div className="Box"> </div>
                ): null}
            </div>
        </div>
    )
}

export default JoinPOP;