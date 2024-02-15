import React, { useState, useEffect } from "react";
import axios from "axios";
import exitBtn from '../Buttons/exitBtn.png';

import './AddPop.css';

function AddPop ({ ClosePop, SelectedGroup }) {
    const [userList, setUserList] = useState([]);

    const GetFriends = () => {
        axios.get('http://192.168.8.130:3003/friend/list', { withCredentials: true })
        .then((res) => {
            setUserList(res.data);
        })
        .catch(error => {
            console.error("Error fetching user list:", error);
        });
    }

const sendInvite = (e) => {
    console.log("user id : ",e.target.value);
    console.log("group id : ",SelectedGroup.id);
    axios.post('http://192.168.8.130:3003/chat/admins/add', { joininID: e.target.value, grpName:SelectedGroup.name }, { withCredentials: true })
    .then((res) => {
        if (res.data === "Not group owner") {
            alert("You are not the owner of this group");
        }
        else if (res.data === "CAN\'T ADD USER TO ADMIN") {
            alert('CAN\'T ADD USER TO ADMIN');
        }
        console.log(res);
    })
}

    useEffect(() => {
        GetFriends();
    }, []);

    return (
        <div>
            <div className="Addbg"> {/* Close popup when clicking outside */}
            <div className="AddContainer">
            <button onClick={() => { ClosePop(false) }}>
                <i className="fa-regular fa-circle-xmark" style={{ backgroundColor: 'transparent', border: 'none' }}></i>
                </button>
                <div className="PotUsers">
                    {userList.map((user, index) => (
                        <div key={index} className="PotUser">
                            <img src={user.image} alt="user" style={{ width: 100, height: 100 , borderRadius: "50%", margin:"10px"}} alt={user.login} />
                            <p>{user.name}</p>
                            <button value={user.id} onClick={sendInvite}>Add</button>
                        </div>
                    ))}
                </div>
            </div>
            </div>
        </div>
    )
}

export default AddPop;
