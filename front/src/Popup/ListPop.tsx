import React, { useState, useEffect } from "react";
import './ListPop.css';
import exitBtn from '../Buttons/exitBtn.png';
import axios from "axios";

function ListPop({ ClosePop, SelectedGroup }) {
    const [userList, setUserList] = useState([]);
    const [currUser, setCurrUser] = useState('');
    const [groupInfo, setGroupInfo] = useState(null);
    const [userRole, setUserRole] = useState('');
    const [selectedUser, setSelectedUser] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState({});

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
        }
    }, [currUser, groupInfo]);

    const toggleDropdown = (userId) => {
        setDropdownOpen(prevState => ({
            ...prevState,
            [userId]: !prevState[userId]
        }));
    };

    const handleOptionChange = (event) => {
        setSelectedUser(event.target.value);
    };

    const isAdmin = (userId) => {
        return groupInfo && groupInfo.admins && groupInfo.admins.includes(userId);
    };

    return (
        <div className="listbg">
            <div className="ListContainer">
                <button className="exitBtn" onClick={() => { ClosePop(false) }}> <img className="exitBtn" src={exitBtn} alt="exitBtn" /></button>
                <div className="users">
                    {userList.map((user, index) => (
                        <div key={index} className="user">
                            <img className='img' src={user.image} style={{ width: 50, height: 50 }} alt={user.login} onClick={() => toggleDropdown(user.id)} />
                            {dropdownOpen[user.id] && (
                                <select className="selection" onChange={handleOptionChange}>
                                    {!isAdmin(user.id) && (
                                        <>
                                            <option value="mute">Mute</option>
                                            <option value="kick">Kick</option>
                                            <option value="ban">Ban</option>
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
