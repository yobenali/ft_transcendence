import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import "./Profile.css";
import History from './History';
import Statistics from './Statistics';

const Profile = ({ user }) => {
  const [curruser, setCurrUser] = useState<null | User>(null);
  const [incomingUser, setIncomingUser] = useState<null | User>(null);
  const [friendRequestStatus, setFriendRequestStatus] = useState<string | null>(null);
  const [friendBlocked, setFriendBlocked] = useState(false);
  const [isFriend, setIsFriend] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIncomingUser(location.state?.user);
  }, [location.state?.user]);

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    checkFriendStatus();
  }, [incomingUser]);

  const fetchUser = async () => {
    try {
      const response = await axios.get("http://192.168.8.114:3003/user/me", { withCredentials: true });
      setCurrUser(response.data);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  }

  const checkFriendStatus = async () => {
    if (!incomingUser || !incomingUser.id) return;

    try {
      const response = await axios.get(`http://192.168.8.114:3003/friend/request/status`);
      setFriendRequestStatus(response.data.status);
      setIsFriend(response.data.status === 'accepted');
    } catch (error) {
      console.error("Error fetching friend request status:", error);
    }
  };

  const handleFriendRequest = async () => {
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }

    try {
      const friendRequestsResponse = await axios.get("http://192.168.8.114:3003/friend/list", { withCredentials: true });
      const friendRequests = friendRequestsResponse.data;
      console.log("Friend requests:", friendRequestsResponse.data);
      const isFriendRequestSent = friendRequests.some(request => request.id === incomingUser.id);
      
      if (isFriendRequestSent) {
        console.log("Friend request already sent to this user");
        return;
      }

      const baseURL = "http://192.168.8.114:3003/friend";
      const inviteResponse = await axios.post(`${baseURL}/invite`, { invited: incomingUser.login }, { withCredentials: true });
      setFriendRequestStatus("sent");
      setIsFriend(false);
      console.log("Friend request sent:", inviteResponse.data);
    } catch (error) {
      console.error("Error sending friend request:", error.message);
    }
  };

  const handleBlock = () => {
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }
  
    const baseURL = "http://192.168.8.114:3003/user";
    axios
      .post(`${baseURL}/block`, { blocked: incomingUser.login }, { withCredentials: true })
      .then((response) => {
        setFriendBlocked(true);
        console.log("User blocked successfully");
      })
      .catch((error) => {
        console.error("Error blocking user:", error.message);
      });
  };
  // const handleAccept = () => {
  //   if (!incomingUser || !incomingUser.login) {
  //     console.error("Incoming user object or login property is undefined");
  //     return;
  //   }
  
  //   const baseURL = "http://192.168.8.114:3003/friend/accept";
  //   axios
  //     .post(baseURL, { accepted: incomingUser.login }, { withCredentials: true })
  //     .then((response) => {
  //       console.log("Friend request accepted successfully");
  //     })
  //     .catch((error) => {
  //       console.error("Error accepting friend request:", error.message);
  //     });
  // };

  // const handleRefuse = () => {
  //   if (!incomingUser || !incomingUser.login) {
  //     console.error("Incoming user object or login property is undefined");
  //     return;
  //   }
  
  //   const baseURL = "http://192.168.8.114:3003/friend/refuse";
  //   axios
  //     .post(baseURL, { refused: incomingUser.login }, { withCredentials: true })
  //     .then((response) => {
  //       console.log("Friend request refused successfully");
  //     })
  //     .catch((error) => {
  //       console.error("Error refusing friend request:", error.message);
  //     });
  // };

  const handleRemove = () => {
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }
  
    const baseURL = "http://192.168.8.114:3003/friend/remove";
    axios
      .post(baseURL, { removed: incomingUser.login }, { withCredentials: true })
      .then((response) => {
        console.log("Friend removed successfully");
      })
      .catch((error) => {
        console.error("Error removing friend:", error.message);
      });
  };
  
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
          <p className="Name">{incomingUser?.id}</p>
          {incomingUser && incomingUser.id !== curruser?.id && (
            <div className="status">
              <button
                className={`block ${friendBlocked ? "disabled" : ""}`}
                onClick={handleBlock}
                disabled={friendBlocked}
              >
                {friendBlocked ? "Friend blocked" : "Block this person"}
              </button>
              {friendRequestStatus === "pending" && (
                <button className="pending">Friend Request Pending</button>
              )}
              {friendRequestStatus === "sent" && (
                <button className="sent">Friend Request Sent</button>
              )}
              {friendRequestStatus === "accepted" && (
                <button className="remove" onClick={handleRemove}>Remove User</button>
              )}
              {friendRequestStatus === "refused" && (
                <button className="refused" onClick={handleFriendRequest}>Send Friend Request</button>
              )}
              {!isFriend && !friendRequestStatus && (
                <button className="invite" onClick={handleFriendRequest}>Send Friend Request</button>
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