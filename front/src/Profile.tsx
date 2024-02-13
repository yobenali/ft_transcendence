import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import "./Profile.css";
import History from './History';
import Statistics from './Statistics';


const Profile = () => {
  const [user, setUser] = useState<null | User>(null);
  const location = useLocation();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get("http://localhost:3003/user/me", {
          withCredentials: true,
        });

        if (response.status === 200) {
          const fetchedUser = response.data;
          setUser({
            id: fetchedUser.id,
            name: fetchedUser.name,
            image: fetchedUser.image,
            login: fetchedUser.login,
            bio: fetchedUser.bio,
          });
        }
      } catch (error) {
        console.error("Error fetching user:", error.message);
      }
    };

    if (!location.state?.user) {
      fetchUser();
    } else {
      setUser(location.state.user);
    }
    console.log(location.state?.user);
  }, []);

  const [friendRequestSent, setFriendRequestSent] = useState(false);
  const [friendBlocked, setFriendBlocked] = useState(false);

  const handleFriendRequest = () => {
    const baseURL = "http://localhost:3003/friend";

    axios
      .post(`${baseURL}/invite`, { invited: user.login }, { withCredentials: true })
      .then((response) => {
        setFriendRequestSent(true);
      })
      .catch((error) => {
        console.error("Error sending friend request:", error.message);
      });
  };

  const handleBlock = () => {
    const baseURL = "http://localhost:3003/user";
    axios
      .post(`${baseURL}/block`, { blocked: user.login }, { withCredentials: true })
      .then((response) => {
        setFriendBlocked(true);
      })
      .catch((error) => {
        console.error("Error blocking user:", error.message);
      });
  };

  return (
    <div className="Profile">
      {user && (
        <div
          className="overview"
          style={{
            backgroundSize: "cover",
            filter: "blur(50%)",
            backgroundImage: `url(${user.image})`,
          }}
        >
          <img
            src={user.image}
            alt="UserImg"
            className="UserImg"
            style={{ width: "100px" }}
          />
          <p className="Name">{user.name}</p>
          {/* <p className="Bio">{user.bio}</p> */}
          {location.state?.user !== undefined && (
            <div className="status">
              <button
                className={`block ${friendBlocked ? "disabled" : ""}`}
                onClick={handleBlock}
                disabled={friendBlocked}
              >
                {friendBlocked ? "Friend blocked" : "Block this person"}
              </button>
              <button
                className={`invite ${friendRequestSent ? "disabled" : ""}`}
                onClick={handleFriendRequest}
                disabled={friendRequestSent}
              >
                {friendRequestSent
                  ? "Friend Request Sent"
                  : "Send a friend request"}
              </button>
            </div>
          )}
        </div>
      )}  
      <History user={user} />
      <Statistics user={user} />
    </div>
  );
};

export default Profile;
