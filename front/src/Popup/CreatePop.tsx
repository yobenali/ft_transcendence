import React, { ChangeEvent, useState } from "react";
import './CreatePop.css';
import exitBtn from '../Buttons/exitBtn.png';
import axios from "axios";
import {FaceIcon} from '@radix-ui/react-icons';
import toast from "react-hot-toast";
// import GroupImg from '../assets/profilePic.jpg';

function CreatePop({ ClosePop }) {
  const [isPrv, setisPrv] = useState(false);
  const [isPublic, setisPublic] = useState(false);
  const [isProtected, setisProtected] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [image, setImage] = useState<FormData>();
  const [GroupPass, setGroupPass] = useState("");
  const [GroupType, setGroupType] = useState("PUBLIC");

  const handleCheckBoxChange = () => {
    setisPrv((prev) => !prev);
  };


  const handleGImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      let data = new FormData();
      data.append('photo', e.target.files[0], e.target.files[0].name);
      if(e.target.files[0].size > 10000000){
        toast.error("Image size should be less than 10MB");
        return;}
      else if (e.target.files[0].type !== "image/jpeg" && e.target.files[0].type !== "image/png") {
        toast.error("Image should be in .jpeg or .png format");
        return;
      }
      else
        setImage(data);
      console.log("=> ",e.target.files[0]);
      
      //check the leght
      }
    
  };


  const HandleGroupCreation = () => {
    if (groupName.trim() === "") {
      toast.error("Group name is cannot be empty!");
      return;
    }
    if (groupName.length < 4) {
      toast.error("Group name is too short!");
      return;
    }
    let strRegex = new RegExp(/^[a-z0-9]+$/i);
    if (!strRegex.test(groupName)) {
      toast.error("Group name should contain only letters and numbers!");
      return;
    }
    console.log("Group name :", groupName);
    if (!groupName 
      || !image) {
      toast.error("Group name/image is required");;
    }
    else {
    console.log("Group type", GroupType);
    axios.post(process.env.REACT_APP_backURL+'/chat/create_group', {grpName:groupName, code:GroupPass, type:GroupType }, { withCredentials: true })
      .then((response) => {
        console.log(response);
      })
      .catch((error) => {
        console.error(error);
      });
      
      if (image) {
        // console.log('gfdvsqhbkj  =>', groupName);
        axios.post(process.env.REACT_APP_backURL+'/chat/updateGrpImg/'+groupName, image, { withCredentials: true }).then((rsp) => {
          console.log(rsp);
        });
      }
      ClosePop(false);
    }
  };
  const handleGstate = (e: ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;
    if (selectedValue === "private") {
      setGroupType("PRIVATE");
      setisPrv(true);
      setisPublic(false);
      setisProtected(false);
    } else if (selectedValue === "protected") {
      setGroupType("PROTECTED");
      setisProtected(true);
      setisPublic(false);
      setisPrv(false);
    } else {
      setGroupType("PUBLIC");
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
          <input required={true} maxLength={25} type="text" placeholder="Name your group" className="GroupName" onChange={(e) => {
            setGroupName(e.target.value)}} />
          <select className="G_State" onChange={handleGstate} name="Mode" id="">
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
          <button className="Create-Confirm" onClick={() => { HandleGroupCreation(); }}>Create Group</button>
        </div>
      {/* </div> */}
    </div>
  );
}

export default CreatePop;
