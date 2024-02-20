import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import "./Profile.css";
import History from './History';
import Statistics from './Statistics';
import { io } from "socket.io-client";
const socket = io(process.env.REACT_APP_backURL+"/notifs", {transports: ['websocket']})

const Profile = ({ user }) => {
  const [curruser, setCurrUser] = useState<null | User>(null);
  const [incomingUser, setIncomingUser] = useState<null | User>(null);
  const [friendRequestSent, setFriendRequestSent] = useState(() => {
    return localStorage.getItem("friendRequestSent") === "true" ? true : false;
  });
  const [friendBlocked, setFriendBlocked] = useState(() => {
    return localStorage.getItem("friendBlocked") === "true" ? true : false;
  });
  const [isFriend, setIsFriend] = useState(false);
  const [showInviteButton, setShowInviteButton] = useState(true); // State to manage the visibility of the invite button
  const location = useLocation();

  useEffect(() => {
    setIncomingUser(location.state?.user);
  }, [location.state?.user]);

  useEffect(() => {
    fetchUser();
    subscribeToBlockStatus();
  
  }, []);

  useEffect(() => {
    if (curruser && incomingUser) {
      checkFriendshipStatus();
    }
  }, [curruser, incomingUser]);

  useEffect(() => {
    localStorage.setItem("friendRequestSent", friendRequestSent);
  }, [friendRequestSent]);

  useEffect(() => {
    localStorage.setItem("friendBlocked", friendBlocked);
  }, [friendBlocked]);

  const fetchUser = async () => {
    try {
      const response = await axios.get(process.env.REACT_APP_backURL+"/user/me", { withCredentials: true });
      setCurrUser(response.data);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  }

  const notifyFriendInvite=()=>{
    console.log('sending' ,curruser)
    console.log('receinving' ,incomingUser)
    socket.emit('SetNotif', {
      'type': 'Friend',
      'receive': incomingUser.id
    })
  }

  const checkFriendshipStatus = async () => {
    try {
      const response = await axios.get(process.env.REACT_APP_backURL+"/friend", { withCredentials: true });
      const friends = response.data;
      const isFriend = friends.some(friend => friend.id === incomingUser.id);
      setIsFriend(isFriend);
      if (isFriend) {
        setFriendRequestSent(false);
      }
    } catch (error) {
      console.error("Error checking friendship status:", error);
    }
  }

  const handleFriendRequest = async () => {
    notifyFriendInvite();
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }
    const baseURL = process.env.REACT_APP_backURL+"/friend";
    await axios.post(`${baseURL}/invite`, { invited: incomingUser.login }, { withCredentials: true })
      .then((response) => {
        setFriendRequestSent(true);
        console.log("Friend request sent:", response.data);
      })
      .catch((error) => {
        console.error("Error sending friend request:", error.message);
      });
  };

  const handleBlock = async () => {
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }
  
    const baseURL = process.env.REACT_APP_backURL+"/user";
  
    if (friendBlocked) {
      await axios.post(`${baseURL}/unblock`, { unblocked: incomingUser.login }, { withCredentials: true })
        .then((response) => {
          setFriendBlocked(false);
          setShowInviteButton(true); // Show invite button after unblocking
        })
        .catch((error) => {
          console.error("Error unblocking user:", error.message);
        });
    } else {
      await axios.post(`${baseURL}/block`, { blocked: incomingUser.login }, { withCredentials: true })
        .then((response) => {
          setFriendBlocked(true);
          setFriendRequestSent(false); // Unblock also removes the user from friend list
          setShowInviteButton(false); // Hide invite button after blocking
        })
        .catch((error) => {
          console.error("Error blocking user:", error.message);
        });
    }
  };

  useEffect(() => {
    const baseURL = process.env.REACT_APP_backURL+"/user";

    axios.get(`${baseURL}/blocked_list`, {
      withCredentials: true
    }).then((res) => {
      console.log("blocked list: ", res);
      console.log("incoming user id: ", incomingUser?.id);
      setShowInviteButton(res.data.find((user) => user.id === incomingUser?.id) ? false: true);
      setFriendBlocked(res.data.find((user) => user.id === incomingUser?.id) ? true: false);
    }).catch((err) => {
      console.log("error in blocked list: " ,err);
    })
  }, [incomingUser]);

  const handleRemove = async () => {
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }
  
    const baseURL = process.env.REACT_APP_backURL+"/friend/remove";
    await axios.post(baseURL, { removed: incomingUser.login }, { withCredentials: true })
      .then((response) => {
        console.log("Friend removed successfully");
        setIsFriend(false);
        setFriendRequestSent(false);
      })
      .catch((error) => {
        console.error("Error removing friend:", error.message);
      });
  };

  const subscribeToBlockStatus = () => {
    socket.on('blockStatusUpdate', (data) => {
      if (data.userId === incomingUser.id) {
        setFriendBlocked(data.blocked);
        setShowInviteButton(!data.blocked); 
      }
    });
  };

  // const buttonText = ;
  // const blockButtonText = friendBlocked ? "Unblock" : "Block";

  return (
    <div className="Profile">
      {incomingUser && (
        <div
          className="overview"
          style={{
            backgroundSize: "cover",
            filter: "blur(50%)",
            backgroundImage: `url(${incomingUser.image})`,
          }}
        >
          <img
            src={incomingUser.image}
            alt="UserImg"
            className="UserImg"
            style={{ width: "100px" }}
          />
          <p className="Name">{incomingUser?.login}</p>
          <p className="Bio">{incomingUser?.bio}</p>
          {incomingUser && incomingUser.id !== curruser?.id && (
            <div className="status">
              <button
                className={`block ${friendBlocked ? "disabled" : ""}`}
                onClick={handleBlock}
              >
                {friendBlocked ? "Unblock" : "Block"}
              </button>
              {showInviteButton && (
                <button
                  className={`invite ${friendRequestSent ? "disabled" : ""}`}
                  onClick={isFriend ? handleRemove : handleFriendRequest}
                  disabled={friendRequestSent}
                >
                  {isFriend ? "RemoveUser" : (friendRequestSent ? "Friend Request Sent" : "Send a friend request")}
                </button>
              )}
            </div>
          )}
        </div>
      )}
      <History user={incomingUser || curruser} />
      <Statistics user={incomingUser || curruser} />
    </div>
  );
};

export default Profile;
