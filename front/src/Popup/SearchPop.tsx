import React, { useState } from "react";
import exitBtn from '../Buttons/exitBtn.png';
import './SearchPop.css';
import { MagnifyingGlassIcon } from '@radix-ui/react-icons';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Profile from "../Profile";

interface SearchPopProps {
    ClosePop: (bool: boolean) => void;
}

function SearchPop({ ClosePop }: SearchPopProps) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = async (event) => {
      if (event.key === 'Enter') {
          try {
              const searchTermValue = event.target.value;
              const response = await axios.get('http://localhost:3003/profile/user/' + searchTermValue, { withCredentials: true });
              console.log(response.data);
              navigate(`/profile/${searchTermValue}`, { state: { user: response.data } }); // Pass user data as state
              ClosePop(false);
          } catch (error) {
              console.error('Error fetching data:', error);
              // Handle errors here
          }
      }
  };

  return (
      <div className="Search_Bg">
          <div className="exitBtn" onClick={() => ClosePop(false)}>
              <img className="exitBtn" src={exitBtn} alt="exitBtn" />
          </div>
          <input type="search" placeholder="Search for user" className="SearchContainer" onKeyDown={handleSearch} />
          {/* {searchTerm && <Profile user={searchTerm} />} */}
      </div>
  );
}

export default SearchPop;
