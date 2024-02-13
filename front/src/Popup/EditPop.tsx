import React, { ChangeEvent, useState } from "react";
import './EditPop.css';
import exitBtn from '../Buttons/exitBtn.png';
import axios from "axios";
import {FaceIcon} from '@radix-ui/react-icons';
// import GroupImg from '../assets/profilePic.jpg';

function ListPop({ ClosePop }) {
  const [isPrv, setisPrv] = useState(false);
  const [isPublic, setisPublic] = useState(false);
  const [isProtected, setisProtected] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [image, setImage] = useState<FormData>();
  const [GroupPass, setGroupPass] = useState("");

  const handleCheckBoxChange = () => {
    setisPrv((prev) => !prev);
  };


  const fetchGroup = () => {
    axios.get('http://localhost:3003/chat/group', { withCredentials: true })
      .then((response) => {
        console.log(response);
      })
      .catch((error) => {
        console.error(error);
      });
  }


  const handleGImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      let data = new FormData();
      data.append('grpName', groupName);
      data.append('photo', e.target.files[0], e.target.files[0].name);
      setImage(data);
      console.log(image);
    }
  };

  const HandleGroupCreation = () => {
    axios.post('http://localhost:3003/chat/create_group', {grpName:groupName, code:GroupPass}, { withCredentials: true })
      .then((response) => {
        console.log(response);
      })
      .catch((error) => {
        console.error(error);
      });
      
      if (image) {
        axios.post('http://localhost:3003/chat/updateGrpImg', image, { withCredentials: true }).then((rsp) => {
          console.log(rsp);
        });
      }
  };
  const handleGstate = (e: ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;
    if (selectedValue === "private") {
      setisPrv(true);
      setisPublic(false);
      setisProtected(false);
    } else if (selectedValue === "protected") {
      setisProtected(true);
      setisPublic(false);
      setisPrv(false);
    } else {
      setisPublic(true);
      setisProtected(false);
      setisPrv(false);
    }
  };
  
  return (
    <div className="CreateBg">
      <div className="CreateContainer">
        <div className="exitBtn" onClick={() => { ClosePop(false) }}>
          <img src={exitBtn} alt="exitBtn" className="exitBtn" />
        </div>
        {/* <div className="_CreateGroup"> */}
        <div className="GroupImgContainer" style={{width: "50px"}}>
        <input
          type="file"
          id="GroupImgInput"
          className="GroupImg"
          style={{ display: "none" }}
          accept="image/*"
          onChange={handleGImage}
        />
        <label htmlFor="GroupImgInput" className="GroupImgContainer">
          <i className="GroupImg"></i>
        </label>
      </div>
          <input required type="text" placeholder="Edit group name" className="GroupName" onChange={(e) => setGroupName(e.target.value)} />
          <select className="G_State" onChange={handleGstate} name="Mode" id="">
            <option value="default" disabled>Select Group Type</option>
            <option value="public">Public</option>
            <option value="private">Private</option>
            <option value="protected">Protected</option>
          </select>
          {/* <label className="checkbox-label">
            <input type="checkbox" style={{ display: "none" }} onChange={handleCheckBoxChange} />
            <i className={`fa ${isPrv ? 'fa-lock' : 'fa-lock-open'} fa-lg`} id="toggleIcon"></i>
          </label> */}
          {isProtected && (
            <input required type="password" placeholder="Set your Group password" className="GroupPass" onChange={(e) => setGroupPass(e.target.value)} />
          )}
          <button className="Create-Confirm" onClick={() => { HandleGroupCreation(); ClosePop(false); }}>Edit Group</button>
        </div>
      {/* </div> */}
    </div>
  );
}

export default ListPop;
