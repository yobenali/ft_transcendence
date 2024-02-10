import React, { ChangeEvent, useState } from "react";
import './CreatePop.css';
import exitBtn from '../Buttons/exitBtn.png';
import axios from "axios";
// import GroupImg from '../assets/profilePic.jpg';

function CreatePop({ ClosePop }) {
  const [isPrv, setisPrv] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [image, setImage] = useState<FormData>();
  const [GroupPass, setGroupPass] = useState("");

  const handleCheckBoxChange = () => {
    setisPrv((prev) => !prev);
  };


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

  return (
    <div className="CreateBg">
      <div className="CreateContainer">
        <button className="exitBtn" onClick={() => { ClosePop(false) }}>
          <img src={exitBtn} alt="exitBtn" className="exitBtn" />
        </button>
        <div className="_CreateGroup">
          <div className="GroupImgContainer">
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
          <input type="text" placeholder="Name your group" className="GroupName" onChange={(e) => setGroupName(e.target.value)} />
          <label className="checkbox-label">
            <input type="checkbox" style={{ display: "none" }} onChange={handleCheckBoxChange} />
            <i className={`fa ${isPrv ? 'fa-lock' : 'fa-lock-open'} fa-lg`} id="toggleIcon"></i>
          </label>
          {isPrv && (
            <input required type="password" placeholder="Set your Group password" className="GroupPass" onChange={(e) => setGroupPass(e.target.value)} />
          )}
          <button className="Create-Confirm" onClick={() => { HandleGroupCreation(); ClosePop(false); }}>Create Group</button>
        </div>
      </div>
    </div>
  );
}

export default CreatePop;
