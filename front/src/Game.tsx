import axios from "axios";
import React, { useEffect, useState } from "react";

interface User {
    id: number,
    username: string,
    image:string
}

function Game(): JSX.Element {
    const [User, SetUSer] = useState<User | null>();
    const [dfa, Set2Fa] = useState<boolean | null>(true);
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
            }
        })
        .catch((err)=>{
            console.log(err);
        })
    }
    const handleLogout =() => {
        const req = axios.get('http://localhost:3003/user/logout', {withCredentials: true})
        req.then((responce)=>{
            if (responce.status===200){
                localStorage.setItem('Logged', 'false')
                window.location.reload()
            }
        }).catch((err)=>{
            if (err.code === "ERR_BAD_REQUEST"){
                localStorage.setItem('Logged', 'false')
                window.location.reload()
            }
            console.log(err)
        })
        
    }
    const change2faState = () => {
        Set2Fa(!dfa);
        console.log('==>', dfa)
        axios.post('http://localhost:3003/2fa/status', { is2FA: dfa}, {withCredentials: true})
    }
    const post2faData = async () => {
        await axios.post('http://localhost:3003/2fa/validate', {code :"321797"}, {withCredentials: true})
        .then((rsp)=>{
            console.log(rsp)
        })
    }
    useEffect(()=>{
    fetchUser();
}, []);
return (

    <div>
        <img src={User?.image} style={{width: 150,borderRadius: 100}}></img>
        <h1>L3eeeb lia mea krk a si {User?.username}</h1>
        <h5>Wanna <a onClick={handleLogout}>Logout</a></h5>
        <button onClick={change2faState}>2fa</button>
        <button onClick={post2faData}>submit</button>
    </div>
    );
}
export default Game;