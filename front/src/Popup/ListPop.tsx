import React, { useState, useEffect } from "react";
import './ListPop.css';
import exitBtn from '../Buttons/exitBtn.png'
import axios from "axios";

function ListPop({ ClosePop, SelectedGroup }) {
    const [userList, setUserList] = useState([]);
    const [curruser, setcurruser] = useState('');

    const fetchCurrUser = () => {
        axios.get('http://localhost:3003/user/me', { withCredentials: true })
            .then((res) => {
                setcurruser(res.data);
                console.log(res.data);
            })
            .catch(error => {
                console.error("Error fetching user:", error);
            });
    }


    useEffect(() => {
        if (SelectedGroup) {
            axios.get('http://localhost:3003/chat/getGrpUsers/' + SelectedGroup.id, { withCredentials: true })
                .then((res) => {
                    console.log(res.data);
                    setUserList(res.data);
                })
                .catch(error => {
                    console.error("Error fetching user list:", error);
                });
        }
        fetchCurrUser();
        isAdmin(curruser);
    }, [SelectedGroup]);

    const isAdmin = (user) => {
        console.log("current user : ", SelectedGroup)

    }

    return (
        <div className="listbg">
            <div className="ListContainer">
                <button className="exitBtn" onClick={() => { ClosePop(false) }}> <img className="exitBtn" src={exitBtn} alt="exitBtn" /></button>
                <div className="users">
                    {userList.map((user, index) => (
                        <div key={index} className="user">
                            <img className='img' src={user.image} style={{ width: 50, height: 50 }} alt={user.login} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ListPop;
