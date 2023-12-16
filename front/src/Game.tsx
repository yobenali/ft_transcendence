import axios from "axios";
import React, { useEffect, useState } from "react";

interface User {
    id: number,
    username: string,
    image:string
}

function Game(): JSX.Element {
    const [User, SetUSer] = useState<User | null>();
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
            if (err.code == "ERR_BAD_REQUEST"){
                localStorage.setItem('Logged', 'false')
                window.location.reload()
            }
            console.log(err)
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
    </div>
    );
}
export default Game;