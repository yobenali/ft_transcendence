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
        // .catch((err)=>{
            // console.log(err);
        // })
        // User = (await responce).data;
        // const responce = await 
    }
    useEffect(()=>{
    fetchUser();
}, []);
return (
    <div>
        <h1>L3eeeb lia mea krk a si </h1>
    </div>
    );
}
export default Game;