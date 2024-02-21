import React, { useState } from "react";
import exitBtn from '../Buttons/exitBtn.png';
import './SearchPop.css';
import { MagnifyingGlassIcon } from '@radix-ui/react-icons';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Profile from "../Profile";
import toast, { Toaster } from 'react-hot-toast';
import { get } from "http";

interface SearchPopProps {
    ClosePop: (bool: boolean) => void;
}

function SearchPop({ ClosePop }: SearchPopProps) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");


    // const getuserid = async (id:number, searchTermValue:any) => {
     

    // }


  const handleSearch = async (event) => {
      if (event.key === 'Enter') {
        const searchTermValue = event.target.value;
        const response = await axios.get(process.env.REACT_APP_backURL+'/profile/user/' + searchTermValue, { withCredentials: true });
        console.log("handle search : ", response.data);
        // setid(response.data);
        const id = response.data.id;
        const data = response.data;
        if(response.data === 'user not found')
            toast.error("user does not exist")
   
        else{
            // getuserid(id, searchTermValue);
            // debugger;
            const response = await axios.get(process.env.REACT_APP_backURL+'/profile/id/'+ id, { withCredentials: true })
            .then(()=>{
                navigate(`/profile/${searchTermValue}`, { state: { user: data} }); // Pass user data as state
                ClosePop(false);
                toast.success("user found")
            }).catch((e)=>{
                if (e.response.status == 403)
                    toast.error("user is blocked")
                else
                    toast.error("user not found")
            })
        }
      }
  };

  return (
      <div className="Search_Bg">
          <Toaster position="top-center" toastOptions={{ style: { zIndex: 9999 } }} />
          <div className="exitBtn" onClick={() => ClosePop(false)}>
              <img className="exitBtn" src={exitBtn} alt="exitBtn" />
          </div>
          <input type="search" placeholder="Search for user" className="SearchContainer" onKeyDown={handleSearch} />
          {/* {searchTerm && <Profile user={searchTerm} />} */}
      </div>
  );
}

export default SearchPop;
