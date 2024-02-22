import React, { useState, useEffect } from "react";
import axios from "axios";
import exitBtn from '../Buttons/exitBtn.png';
import toast, { Toaster } from 'react-hot-toast';


import './AddPop.css';

function AddPop ({ ClosePop, SelectedGroup }) {
    const [userList, setUserList] = useState([]);
    const [userID, setUserID] = useState();

    const GetFriends = () => {
        axios.get(process.env.REACT_APP_backURL+'/friend/list', { withCredentials: true })
        .then((res) => {
            console.log("GET--->",res.data);
            setUserList(res.data);
        })
        .catch(error => {
            console.error("Error fetching user list:", error);
        });
    }

    const sendInvite = (e) => {
        const selectedUserID = e.target.value;
        setUserID(selectedUserID);
        console.log( "user : ", e.target.value); // Log the selectedUserID instead of userID

        // console.log(SelectedGroup);
        axios.post(process.env.REACT_APP_backURL+'/chat/addUser', { userID: e.target.value, room: SelectedGroup.id }, { withCredentials: true })
        .then((res) => {
            if (res.data === "Not group owner") {
                toast.error("You are not the owner of this group");
            }
            else if (res.data === "CAN\'T ADD USER TO ADMIN") {
                toast.error('CAN\'T ADD USER TO ADMIN');
            }
            else
                toast.success("User added to group");
            console.log(res);
        })
    }

    useEffect(() => {
        GetFriends();
    }, [SelectedGroup]);

    return (
        <div>
            <div className="Addbg"> {/* Close popup when clicking outside */}
            {/* <Toaster position="top-center" toastOptions={{ style: { zIndex: 9999 } }} /> */}
            <div className="AddContainer">
            <div onClick={() => { ClosePop(false) }}>
                <i className="fa-regular fa-circle-xmark" style={{ backgroundColor: 'transparent', border: 'none', marginRight:'auto' }}></i>
                </div>
                <div className="PotUsers">
                    {userList.map((user, index) => (
                        <div key={index} className="PotUser">
                            <img src={user.image} alt="user" style={{ width: 100, height: 100 , borderRadius: "50%", margin:"10px"}} alt={user.login} />
                            {/* <p>{user.name}</p> */}
                            <button className="SendBTN" value={user.id} onClick={sendInvite}>Add User</button>
                        </div>
                    ))}
                </div>
            </div>
            </div>
        </div>
    )
}

export default AddPop;
