import React, {useState} from "react";
import './JoinPop.css';
import exitBtn from '../Buttons/exitBtn.png'


function JoinPOP({ClosePop}){
    const [SearchBool, setSearchBool] = useState(false);


    const handleClick = () => {
        setSearchBool(true);
    }
    return (
        <div className="JoinBg">
            <div className="JoinContainer">
                <button className="exitBtn_" onClick={() => {ClosePop(false)}}> <img className="exitBtn" src={exitBtn} alt="exitBtn" /></button>
                <input onClick={handleClick} placeholder="Search For Group" type="text" className="Search" />
                {SearchBool? (
                    <div className="Box"></div>
                ): null}
            </div>
        </div>
    )
}

export default JoinPOP;