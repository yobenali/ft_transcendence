import { Socket } from 'socket.io-client';
import exitBtn from './Buttons/exitBtn.png';
import { notif } from './Home';
import './Notifs.css'

function Notifs({setShowNotifs,notifs,notifSocket, gameSocket} : {setShowNotifs :React.Dispatch<React.SetStateAction<boolean>>, notifs: notif[], notifSocket: Socket, gameSocket: Socket}){
    const deleteNotif = (notif: notif) => {
        notifSocket.emit('deleteNotif', notif)
    }
    const handleAccGameInvite = (notif: notif) =>{
    console.log('=p=o=p=')
        gameSocket.emit('StartGameInvit', notif)
    }
    const handleAccFriendRequest = (notif: notif)=>{
        
    }
    return (
        <div className="notifsBG">
            <div className="notifsContainer">
            <img src={exitBtn} alt="" className="Log_exit" onClick={()=>{
                setShowNotifs(false)
            }}/>
            <h1>Notifs:</h1>
            {notifs && notifs.map((notif, index)=>(
                <div className='notif' key={index}>
                    <p>{notif.content}</p>
                    <button onClick={()=>{
                        if (notif.type === 'Game')
                            handleAccGameInvite(notif)
                        else if (notif.type === 'Friend')

                        deleteNotif(notif)
                    }}>ACC</button>
                    <button onClick={()=>{
                        deleteNotif(notif)
                    }}>REF</button>
              </div>
            ))

            }
            </div> 
        </div>
    )
}

export default Notifs