import React, { ChangeEvent, useState } from "react";
import './CreatePop.css';
import exitBtn from '../Buttons/exitBtn.png';
import axios from "axios";
// import GroupImg from '../assets/profilePic.jpg';

function CreatePop({ ClosePop }) {
  const [isPrv, setisPrv] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [image, setImage] = useState<FormData|null>(null);
  const [GroupPass, setGroupPass] = useState("");

  const handleCheckBoxChange = () => {
    setisPrv((prev) => !prev);
  };



  const handleImageChange = () => {
    if (image){
      axios.post('http://localhost:3003/chat/updateGrpImg', {image}, { withCredentials: true })
    }
  }

  const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files){
        let data = new FormData()
        data.append('photo', e.target.files[0], e.target.files[0].name)
        setImage(data)
        console.log(image)
    }
}

  const HandleGroupCreation = () => {
    axios.post('http://localhost:3003/chat/create_group', {grpName:groupName, grpImg:image, code:GroupPass}, { withCredentials: true })
      .then((response) => {
        console.log(response);
      })
      .catch((error) => {
        console.error(error);
      });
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
              onChange={handleImage}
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

// return (
    //     <div className="Popup-parent">
    //         <div className="Popup-content">
    //       <button> 
    //         <img className="OGimg" alt="Avatar" src={User?.image} style={{width: 100, height:100}}/> 
    //       </button> 
    //       <br/> <br/>
    //       <label htmlFor="SUI" className="SetUserImg">Choose File</label>
    //       <input type="file" id="SUI" onChange={handleImage} />
    //       <button> 
    //         <img className="ConfirmBtn" alt="Upload" onClick={handleImageUpdate}/> 
    //       </button>
    //       <button> 
    //         <img className="Set2FA" onClick={change2faState}/>
    //         {isFirstLogin ? (
    //             (tempFA === false) ? (
    //                 <div className="FA_pop">
    //                 <div className="">
    //                     <img className="greetfa"/>
    //                     {/* <p>Scan the QR code below:</p> */}
    //                     <img className="qr_code" src="http://localhost:3003/2fa/generate" alt="QR Code" />
    //                     <label htmlFor="code" className="SFAL"></label>
    //                     <input className="SFA"
    //                     type="input"
    //                     name="code"
    //                     placeholder="Enter your code"
    //                     required
    //                     value={dfaCode}
    //                     onChange={(e) => {
    //                         setdfaCode(e.target.value);
    //                     }}
    //                     />
    //                     <button>
    //                         <img className="ActivateBtn" alt="Activate" onClick={post2faData}/>
    //                     </button>
    //                 </div>
    //                 </div>
    //             ) : null
    //             ) : null}

    //       </button>
    //       <div className="Name_Parent">
    //         <label htmlFor="name" className="SUNL"></label>
    //         <input 
    //           value={newUserName} 
    //           type="input" 
    //           className="SUN" 
    //           placeholder="Set New UserName" 
    //           name="name" 
    //           required 
    //           onChange={(e) => SetNewUserName(e.target.value)} 
    //         />
    //         <br/><br/>
    //         <input type="input" className="SUN" placeholder="Set Your Bio" name="name" />
    //         <label htmlFor="name" className="SUNL"></label>
    //       </div>
        
    //       <button onClick={() => handleNameUpdate()}> 
    //         <img className="Proceed"/> 
    //       </button>
    //       </div>
    //     </div>
    //   );