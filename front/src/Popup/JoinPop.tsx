import React, {useState} from "react";
import './JoinPop.css';
import exitBtn from '../Buttons/exitBtn.png'
import axios from "axios";


function JoinPOP({ClosePop}){
    const [SearchBool, setSearchBool] = useState(false);
    const [Search, setSearch] = useState('');

    const handleSearch = (e) => {
       const reso = axios.post('http://localhost:3003/chat/join_channel', {groupName: e.target.value}, {withCredentials: true})
       reso.then((resp) => {
        if (resp.status === 201){
            console.log(resp.data);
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
            <div className="JoinContainer">
                <button className="exitBtn" onClick={() => {ClosePop(false)}}> <img className="exitBtn" src={exitBtn} alt="exitBtn" /></button>
                <input onClick={handleClick} placeholder="Search For Group" type="text" className="Search" onKeyDown={handleKeydown}/>
                {SearchBool? (
                    <div className="Box"> </div>
                ): null}
            </div>
        </div>
    )
}

export default JoinPOP;