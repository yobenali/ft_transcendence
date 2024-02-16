import React, { useState, useEffect } from "react";
import './ListPop.css';
import exitBtn from '../Buttons/exitBtn.png';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from 'react-hot-toast';

function ListPop({ ClosePop, SelectedGroup }) {
    const [userList, setUserList] = useState([]);
    const [currUser, setCurrUser] = useState('');
    const [groupInfo, setGroupInfo] = useState(null);
    const [userRole, setUserRole] = useState('');
    const [selectedUser, setSelectedUser] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState({});
    const [selects, setSelects] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCurrentUser = () => {
            axios.get('http://localhost:3003/user/me', { withCredentials: true })
                .then((res) => {
                    setCurrUser(res.data);
                })
                .catch(error => {
                    console.error("Error fetching user:", error);
                });
            }
            
            const fetchGroupInfo = () => {
                axios.get('http://localhost:3003/chat/getGrpInfo/' + SelectedGroup.id, { withCredentials: true })
                .then((res) => {
                    setGroupInfo(res.data);
                })
                .catch(error => {
                    console.error("Error fetching group info:", error);
                });
            }
            
            if (SelectedGroup) {
                fetchCurrentUser();
                fetchGroupInfo();
                axios.get('http://localhost:3003/chat/getGrpUsers/' + SelectedGroup.id, { withCredentials: true })
                .then((res) => {
                    setUserList(res.data);
                })
                .catch(error => {
                    console.error("Error fetching user list:", error);
                });
            }
            console.log("currUser : ", currUser);
            console.log("group info : ", groupInfo);
            if (currUser && groupInfo) {
                if (currUser.id === groupInfo.ownerId) {
                    setUserRole('owner');
                } else if (groupInfo.admins && groupInfo.admins.includes(parseInt(currUser.id))) {
                    setUserRole('admin');
                } else {
                    setUserRole('member');
                }
                console.log(userRole);
                // console.log("group admins : ", groupInfo.admins);
            }
        }, [SelectedGroup]);
        
    //     useEffect(() => {
    //         console.log("currUser : ", currUser);
    //         console.log("groupInfo : ", groupInfo);
    //         console.log("user data : ", groupInfo);
    // }, []);


    const toggleDropdown = (userId) => {
        setDropdownOpen(prevState => ({
            ...prevState,
            [userId]: !prevState[userId]
        }));
   
        // console.log("Curr User ID:", currUser.id);
        // console.log("Owner ID:", groupInfo.ownerId);
        // console.log("Admin IDs:", groupInfo.admins);
        // console.log("Dropdown Open:", dropdownOpen);
        // console.log("Selected User ID:", userId);
        // console.log("Is User an Admin:", groupInfo.admins && groupInfo.admins.includes(userId));

    };

    const handleOptionChange = (event, user) => {
        const selectedValue = event.target.value;
        if (selectedValue !== selects) {
            setSelects(selectedValue);
        }
        if (selectedValue === 'kick') {
            axios.post('http://localhost:3003/chat/kick', { grpName: groupInfo?.id, bannedID: user?.id }, { withCredentials: true }).then((resp)=>{
                console.log("kick resp : ",resp);
            });
        } 
        else if (selectedValue === '5' || selectedValue === '10' || selectedValue === '30') {
            axios.post('http://localhost:3003/chat/mute', {grpName: groupInfo?.id , bannedID: user?.id, banTime:selectedValue}, {withCredentials:true}).then((resp)=>{
                console.log(resp);
            })
        }
        else if (selectedValue === 'ban') {
            axios.post('http://localhost:3003/chat/ban', { grpName: groupInfo?.id, bannedID: user?.id }, { withCredentials: true }).then((resp)=>{
                console.log("ban resp : ",resp);
            });
        }
        else if (selectedValue === 'unban') {
            axios.post('http://localhost:3003/chat/unban', { grpName: groupInfo?.id, unbanned: user?.id }, { withCredentials: true }).then((resp)=>{
                console.log("unban resp : ",resp);
            }
            );
        }
        else if (selectedValue === 'Make admin') {
            axios.post('http://localhost:3003/chat/admins/add', { grpName: groupInfo?.id, joininID: user?.id }, { withCredentials: true }).then((resp)=>{
                console.log("Make_Admin resp : ",resp);
                toast.success("User is now an admin")
            });
        }

        if (selectedValue === 'viewProfile') {
            console.log("profile triggered");
            navigate(`/profile/${user.id}`, { state: { user: user } });
        }
        event.target.value = "Default";
        // setSelectedUser(event.target.value);
    };

    return (
        <div className="listbg">
          <Toaster position="top-center" toastOptions={{ style: { zIndex: 9999 } }} />
            <div className="ListContainer">
                <div className="exitBtn" onClick={() => { ClosePop(false) }}> <img className="exitBtn" src={exitBtn} alt="exitBtn" /></div>
                <div className="users">
                    {userList
                        .filter(user => user.id !== currUser.id) // Filter out the current user
                        .map((user, index) => (
                        <div key={index} className="user">
                            {groupInfo?.banned && groupInfo.banned.includes(user.id) 
                                ? <img className='ig_g' src={user.image} style={{ width: 100, height: 100, filter: "grayscale(100%)" , borderRadius: "50%", margin:"10px"}} alt={user.login} onClick={() => toggleDropdown(user.id)} />
                                : <img className='img' src={user.image} style={{ width: 100, height: 100 }} alt={user.login} onClick={() => toggleDropdown(user.id)} />
                            }
    
                            {dropdownOpen[user.id] && (
                                <select className="selection" defaultValue={"Default"} onChange={(event) => handleOptionChange(event, user)}>
                                    <option value={"Default"} disabled>Select an option</option>
                                    {userRole === 'admin' || userRole === 'owner' && (
                                        <>
                                            <optgroup label="mute" style={{color: "black"}}>
                                                <option value="5" className="5min">5 Minutes</option>
                                                <option value="10" className="10min">10 Minutes</option>
                                                <option value="30" className="30min">30 Minutes</option>
                                            </optgroup>
                                            {userRole === 'owner' && groupInfo.admins && groupInfo.admins.some(admin => admin.id === user.id) && (
                                                <option value="Remove from admin list" className="Remove_Admin">Remove from Admin List</option>
                                            )}
                                            {userRole === 'admin' || (userRole === 'owner' && groupInfo.admins && !groupInfo.admins.includes(user.id)) && (
                                                <option value="Make admin" className="Make_Admin">Make Admin</option>
                                            )}

                                            {user.ismute && <option value="unmute">Unmute</option>}
                                            <option value="kick">Kick</option>
                                            {groupInfo.banned && groupInfo.banned.includes(user.id)
                                                ? <option value="unban">unban</option>
                                                : <option value="ban">ban</option>}
                                        </>
                                    )}
                                    <option value="viewProfile">View Profile</option>
                                </select>
                            )}
                        </div>
                    ))}
    
                </div>
            </div>
        </div>
    );
    
}

export default ListPop;
