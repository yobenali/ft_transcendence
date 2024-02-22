import React, { ChangeEvent, useEffect, useState } from "react";
import './EditPop.css';
import exitBtn from '../Buttons/exitBtn.png';
import axios from "axios";
import {FaceIcon} from '@radix-ui/react-icons';
import toast, { Toaster } from 'react-hot-toast';

// import GroupImg from '../assets/profilePic.jpg';

function ListPop({ ClosePop, SelectedGroup}) {
  const [isPrv, setisPrv] = useState(false);
  const [isPublic, setisPublic] = useState(false);
  const [isProtected, setisProtected] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [image, setImage] = useState<FormData>();
  const [GroupPass, setGroupPass] = useState("");
  const [groupInfo, setGroupInfo] = useState(null);
  const [groupType, setGroupType] = useState("");
  const [updatedGroupType, setUpdatedGroupType] = useState("");

  const handleCheckBoxChange = () => {
    setisPrv((prev) => !prev);
  };
  useEffect(() => {
    fetchGroupInfo();
  }, []);
  
  const fetchGroupInfo = () => {
    axios.get(process.env.REACT_APP_backURL+'/chat/getGrpInfo/' + SelectedGroup.id, { withCredentials: true })
    .then((res) => {
        setGroupInfo(res.data);
        fetchGroupType(res.data);
    })
    .catch(error => {
        console.error("Error fetching group info:", error);
      });
  }
  
  const fetchGroupType = (groupData) => {
    if (groupData.type === "PRIVATE") {
      setGroupType("PRIVATE"); // Set groupType state to "PRIVATE"
    } else if (groupData.type === "PROTECTED") {
      setGroupType("PROTECTED"); // Set groupType state to "PROTECTED"
    } else if (groupData.type === "PUBLIC") {
      setGroupType("PUBLIC"); // Set groupType state to "PUBLIC"
    }
  }
  

// useEffect(() => {
//     // console.log("SelectedGroup : ",groupInfo);
//     // setGroupType(groupInfo?.type);
//   }, [SelectedGroup]);

  const handleGImage = async (e: ChangeEvent<HTMLInputElement>) => {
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
    }
    if (image) {
      console.log('gfdvsqhbkj  =>', groupName);
      axios.post(process.env.REACT_APP_backURL+'/chat/updateGrpImg/'+groupName, image, { withCredentials: true }).then((rsp) => {
        console.log(rsp);
      });
    }
  };


  const handleNameUpdate = async () => {
    console.log("groupName : ",groupName);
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
    if (groupName) {
      axios.post(process.env.REACT_APP_backURL+'/chat/change_grpname', {room:SelectedGroup.id, newName:groupName}, {withCredentials:true}).then((rsp) => {
        console.log("Current status : ",rsp);
      }
      );
    }
  }

  const HandleGroupEdit = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!image||!groupName) {
      toast.error("Please fill in all the fields");
      return;
    }
    else{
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
      handleGstate(e)

      toast.success("Group edited successfully");
      ClosePop(false);
    }
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setUpdatedGroupType(e.target.value);
    // setGroupType(e.target.value);
    console.log("updatedGroupType : ",updatedGroupType);
    // Update UI based on the selected option
    if (e.target.value === "PROTECTED") {
        setisProtected(true);
    } else {
        setisProtected(false);
    }
};

const handleGstate = (e: ChangeEvent<HTMLSelectElement>) => {
    // if (updatedGroupType === "public") {
    //   //remove password
    //   // console.log(SelectedGroup.id);
    //   axios.post(process.env.REACT_APP_backURL+':3003/chat/remove_password', {groupName:SelectedGroup.id}, {withCredentials:true}).then((rsp) => {
    //     console.log("Current status : ",rsp);
    //   });
    // }
    // if (updatedGroupType === "private" && groupType === "public") {
    //   //give link
    // }
    // console.log("updatedGroupType : ",updatedGroupType);
    // console.log("groupType : ",groupType);
    // if (updatedGroupType === "protected" && groupType === "public" || updatedGroupType === "protected" && groupType === "private" || updatedGroupType === "protected" && groupType === "public") {
    //   console.log("Current status : ",SelectedGroup.id, GroupPass);
    //   axios.post(process.env.REACT_APP_backURL+':3003/chat/change_password', {grpName:SelectedGroup.id, code:GroupPass}, {withCredentials:true}).then((rsp) => {
    //     console.log("Current status : ",rsp);
    //   });
    
    //   //add password
    // }
    console.log("Current status : ",SelectedGroup.id, GroupPass);
    axios.post(process.env.REACT_APP_backURL+'/chat/changeState', {newState:updatedGroupType, room:SelectedGroup.id, code:GroupPass}, {withCredentials:true}).then((rsp) => {
      console.log("Current status : ",rsp);
    });
    handleGImage(e);
    handleNameUpdate();
  };
  
  return (
    <div className="CreateBg">
        <div className="CreateContainer">
            <div className="exitBtn" onClick={() => { ClosePop(false) }}>
                <img src={exitBtn} alt="exitBtn" className="exitBtn" />
            </div>
            <div className="GroupImgContainer" style={{width: "50px"}}>
                <input
                    type="file"
                    id="GroupImgInput"
                    className="GroupImg"
                    style={{ display: "none" }}
                    accept="image/*"
                    onChange={handleGImage}
                    // src={image}
                />
                <label htmlFor="GroupImgInput" className="GroupImgContainer">
                    <i className="GroupImg"></i>
                </label>
            </div>
            <input required type="text" placeholder="Edit group name" className="GroupName" onChange={(e) => setGroupName(e.target.value)} />
            <select className="G_State" onChange={handleSelectChange} name="Mode" id="" value={groupType}>
                {/* <option value={groupType} disabled>Select Group Type</option> */}
                <option value="PUBLIC">Public</option>
                <option value="PRIVATE">Private</option>
                <option value="PROTECTED">Protected</option>
            </select>
            {isProtected && (
                <input required type="password" placeholder="Set your Group password" className="GroupPass" onChange={(e) => setGroupPass(e.target.value)} />
            )}
            <button className="Create-Confirm" onClick={HandleGroupEdit}>Edit Group</button>
        </div>
    </div>
);
}

export default ListPop;
