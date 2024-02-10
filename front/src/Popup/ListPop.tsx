import React, { useState, useEffect } from "react";
import './ListPop.css';
import exitBtn from '../Buttons/exitBtn.png';
import axios from "axios";
import { useNavigate } from "react-router-dom";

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
        }, [SelectedGroup]);
        
        useEffect(() => {
            if (currUser && groupInfo) {
                if (currUser.id === groupInfo.ownerId) {
                    setUserRole('owner');
                } else if (groupInfo.admins && groupInfo.admins.includes(currUser.id)) {
                    setUserRole('admin');
                } else {
                    setUserRole('member');
                }
                console.log("groupInfo : ", groupInfo);
            }
            // console.log(.Role);
            console.log("user data : ", groupInfo);
    }, [currUser, groupInfo, selectedUser, selects]);


    const toggleDropdown = (userId) => {
        setDropdownOpen(prevState => ({
            ...prevState,
            [userId]: !prevState[userId]
        }));
        console.log(dropdownOpen);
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
                // console.log(resp);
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

        if (selectedValue === 'viewProfile') {
            console.log("profile triggered");
            navigate('/profile', { state: { user: user } });
        }
        event.target.value = "Default";
        // setSelectedUser(event.target.value);
    };

    return (
        <div className="listbg">
            <div className="ListContainer">
                <button className="exitBtn" onClick={() => { ClosePop(false) }}> <img className="exitBtn" src={exitBtn} alt="exitBtn" /></button>
                <div className="users">
                {userList.map((user, index) => (
                    <div key={index} className="user">
                        {groupInfo?.banned && groupInfo.banned.includes(user.id) 
                            ? <img className='ig_g' src={user.image} style={{ width: 100, height: 100, filter: "grayscale(100%)" , borderRadius: "50%", margin:"10px"}} alt={user.login} onClick={() => toggleDropdown(user.id)} />
                            : <img className='img' src={user.image} style={{ width: 100, height: 100 }} alt={user.login} onClick={() => toggleDropdown(user.id)} />
                        }

                        {/* <img className='img' src={user.image} style={{ width: 100, height: 100 }} alt={user.login} onClick={() => toggleDropdown(user.id)} /> */}
                        {dropdownOpen[user.id] && (
                            <select className="selection" defaultValue={"Default"} onChange={(event) => handleOptionChange(event, user)}>
                                <option value={"Default"} disabled>Select an option</option>
                                {userRole === 'admin' || userRole === 'owner' && (
                                    <>
                                        {/* <option value="mute">Mute</option> */}
                                        <optgroup label="mute" style={{color: "black"}}>
                                            <option value="5" className="5min">5 Minutes</option>
                                            <option value="10" className="10min">10 Minutes</option>
                                            <option value="30" className="30min">30 Minutes</option>
                                        </optgroup>
                                        {user.ismute && <option value="unmute">Unmute</option>}
                                        <option value="kick">Kick</option>
                                        {/* Check if the user's ID exists in the list of banned users' IDs */}
                                        {groupInfo.banned && groupInfo.banned.includes(user.id)
                                            ? <option value="unban">unban</option>
                                            : <option value="ban">ban</option>}
                                    </>
                                )}
                                {/* <option value={"Default"} disabled>Select an option</option> */}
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
