import axios from "axios"
import { useEffect, useState } from "react"

type Msg = {
    sendID: number,
    roomName: string
    msg: string,
  }

function ChatView({message}: {message : Msg[]}): JSX.Element {
    const [messages, setmsg] = useState<Msg[]>([])
    const fetchMsg = async () => {
        if (message[0]){
            const rsp = await axios.get(process.env.REACT_APP_backURL+'/chat/'+message[0].roomName,
            {withCredentials: true})
            console.log('//// ', rsp.data)
            setmsg([...rsp.data])
            
        }
    }
    useEffect(()=>{
        fetchMsg()
    }, [message])
    return (
        <div>
            {messages && messages.map((value, index)=>(
                console.log('=>', value),
                <div key={index}> <h2>{value.sendID} {value.msg} </h2>
                </div>
            ))}
        </div>
    )
}

export default ChatView;