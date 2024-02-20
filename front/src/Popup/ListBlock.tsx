import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import './ListBlock.css'
import axios from "axios";
import { text } from "stream/consumers";


const ListBlock = ({ ClosePop }) => {
    const [blockList, setBlockList] = useState([]);

    const fetchBlockedUsers = () => {
        axios.get(process.env.REACT_APP_backURL+"/user/blocked_list", { withCredentials: true })
            .then((resp) => {
                console.log("resp: ", resp.data);
                setBlockList(resp.data);
            })
            .catch(error => {
                console.error("Error fetching blocked users:", error);
            });
    }

    useEffect(() => {
        fetchBlockedUsers();
    }, []);
    
    const unblockUser = (userId) => {
        console.log("User : ",userId);
        axios.post(process.env.REACT_APP_backURL+"/user/unblock", { unblocked:userId }, { withCredentials: true })
        .then((resp) => {
            // After successful unblocking, refetch the list of blocked users
            console.log(resp.data)
            toast.success("User unblocked successfully");
        })
        .catch(error => {
            console.error("Error unblocking user:", error);
            toast.error("You done goofed up!")
        });
        fetchBlockedUsers();
    }

    return (
        <div className="BlockBg">
            <Toaster position="top-center" toastOptions={{ style: { zIndex: 9999 } }} />
            <div className="BlockContainer">
            <h1 style={{textAlign:"center"}}>Blocked Users</h1>
            <p style={{textAlign:"center"}} >Click on a user to unblock them</p>
                <div className="exitBtn" onClick={() => { ClosePop(false) }}>
                    <i className="fa-regular fa-circle-xmark"></i>
                </div>
                <div className="Blocked_Users">
                    {blockList.map((user, index) => (
                        <div key={index} className="user">
                            <img className='img' src={user.image} style={{ width: 100, height: 100 }} alt={user.login} onClick={() => unblockUser(user.login)} />
                            {/* Add any additional information you want to display */}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ListBlock;
