import { Socket } from 'socket.io-client';
import exitBtn from './Buttons/exitBtn.png';
import { notif } from './Home';
import './GamePop.css'
import axios from 'axios';

function GamePop({setGamePop,gamestats} : {setGamePop :React.Dispatch<React.SetStateAction<boolean | undefined>>, gamestats: any}){

    return (
        <div className="notifsBG">
            <div className="notifsContainer">
            <img src={exitBtn} alt="" className="Log_exit" onClick={()=>{
                setGamePop(false)
            }}/>
            <h1>Game info:</h1>


            
            </div> 
        </div>
    )
}
export default GamePop