// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useLocation } from "react-router-dom";
// import "./Profile.css";
// import History from './History';
// import Statistics from './Statistics';


// const Profile = ({user}) => {
//   const [curruser, setcurrUser] = useState<null | User>(null);
//   const [incomingUser, setincomingUser] = useState<null | User>(null);
//   const location = useLocation();

//   useEffect(() => {
//     setincomingUser(location.state?.user);
//   }, [location.state?.user]);
    
//   useEffect(()=>{
//     fetchUser()
//   },[])

//   const fetchUser = async () => {
//     try {
//       const responce = await axios.get("http://192.168.8.130:3003/user/me", {
//         withCredentials: true,
//       })
//       setcurrUser(responce.data)
//     } catch (error) {
//       alert("Error fetching user:", error);
//       // console.error("Error fetching data:", error);
//     }//   const notifyFriendInvite=()=>{
//     console.log('sending' ,curruser)
//     console.log('receinving' ,incomingUser)
//   }
//   }



//   const [friendRequestSent, setFriendRequestSent] = useState(false);
//   const [friendBlocked, setFriendBlocked] = useState(false);

//   const handleFriendRequest = () => {
//     const baseURL = "http://192.168.8.130:3003/friend";

//     axios
//       .post(`${baseURL}/invite`, { invited: user.login }, { withCredentials: true })
//       .then((response) => {
//         setFriendRequestSent(true);
//       })
//       .catch((error) => {
//         console.error("Error sending friend request:", error.message);
//       });
//   };

//   const handleBlock = () => {
//     const baseURL = "http://192.168.8.130:3003/user";
//     axios
//       .post(`${baseURL}/block`, { blocked: user.login }, { withCredentials: true })
//       .then((response) => {
//         setFriendBlocked(true);
//       })
//       .catch((error) => {
//         console.error("Error blocking user:", error.message);
//       });
//   };

//   return (
//     <div className="Profile">
//       {incomingUser && (
//         <div
//         className="overview"
//         style={{
//           backgroundSize: "cover",
//           filter: "blur(50%)",
//           backgroundImage: `url(${incomingUser.image})`,
//         }}
//         >
          
//           <img
//             src={incomingUser.image}
//             alt="UserImg"
//             className="UserImg"
//             style={{ width: "100px" }}
//       />
//           <p className="Name">{incomingUser.name}</p>
//           {/* <p className="Bio">{user.bio}</p> */}
//           {incomingUser.id != curruser.id && (
//             <div className="status">
//               <button
//                 className={`block ${friendBlocked ? "disabled" : ""}`}
//                 onClick={handleBlock}
//                 disabled={friendBlocked}
//               >
//                 {friendBlocked ? "Friend blocked" : "Block this person"}
//               </button>
//               <button
//                 className={`invite ${friendRequestSent ? "disabled" : ""}`}
//                 onClick={handleFriendRequest}
//                 disabled={friendRequestSent}
//               >
//                 {friendRequestSent
//                   ? "Friend Request Sent"
//                   : "Send a friend request"}
//               </button>
//             </div>
//           )}
//         </div>
//       )}  
//       <History user={user} />
//       <Statistics user={user} />
//     </div>
//   );
// };

// export default Profile;
import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import "./Profile.css";
import History from './History';
import Statistics from './Statistics';
import { io } from "socket.io-client";

const socket = io("http://192.168.8.130:3003/notifs", {transports: ['websocket']})

const Profile = ({ user }) => {
  const [curruser, setCurrUser] = useState<null | User>(null);
  const [incomingUser, setIncomingUser] = useState<null | User>(null);
  const [friendRequestSent, setFriendRequestSent] = useState(false);
  const [friendBlocked, setFriendBlocked] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIncomingUser(location.state?.user);
  }, [location.state?.user]);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await axios.get("http://192.168.8.130:3003/user/me", { withCredentials: true });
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
  const handleFriendRequest = () => {
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }

    const baseURL = "http://192.168.8.130:3003/friend";

    axios.post(`${baseURL}/invite`, { invited: incomingUser.login }, { withCredentials: true })
      .then((response) => {
        setFriendRequestSent(true);
        console.log("Friend request sent:", response.data);
      })
      .catch((error) => {
        console.error("Error sending friend request:", error.message);
      });
  };

  const handleBlock = () => {
    if (!incomingUser || !incomingUser.login) {
      console.error("Incoming user object or login property is undefined");
      return;
    }

    const baseURL = "http://192.168.8.130:3003/user";
    axios
      .post(`${baseURL}/block`, { blocked: incomingUser.login }, { withCredentials: true })
      .then((response) => {
        setFriendBlocked(true);
      })
      .catch((error) => {
        console.error("Error blocking user:", error.message);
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
         <button onClick={notifyFriendInvite}>ADD</button>
         <p className="Name">{incomingUser?.id}</p>
          {incomingUser && incomingUser.id !== curruser?.id && (
            <div className="status">
              <button
                className={`block ${friendBlocked ? "disabled" : ""}`}
                onClick={handleBlock}
                disabled={friendBlocked}
              >block
                {friendBlocked ? "Friend blocked" : "Block this person"}
              </button>
              <button
                className={`invite ${friendRequestSent ? "disabled" : ""}`}
                onClick={handleFriendRequest}
                disabled={friendRequestSent}
              >invite
                {friendRequestSent ? "Friend Request Sent" : "Send a friend request"}
              </button>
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

