import React, { useState } from "react";
import { Search, User } from "lucide-react";
import logo from "../assets/cube.png";
import ProfilePopup from "./ProfilePopup";
import SearchSidebar from "./SearchSidebar";
import { games } from "../data/games";                
import { useNavigate } from "react-router-dom";        

const TopBox = () => {
  const [showProfile, setShowProfile] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const navigate = useNavigate();                      

  return (
    <>
      {/* TopBox Container */}
      <div className="fixed top-4 left-4 bg-[#0d0b14] w-44 rounded-2xl shadow-[0_0_15px_rgba(168,85,247,0.3)] flex flex-col items-center py-4 z-50 border border-purple-700/40">

        {/* Logo Section */}
        <div className="flex items-center mb-3">
          <img src={logo} alt="JoyBox Logo" className="w-9 h-9 object-contain" />
          <p className="text-2xl font-bold px-2 tracking-tight text-purple-300">JBx</p>
        </div>

        {/* Icons */}
        <div className="flex items-center justify-center w-full border-t border-purple-800/40 pt-3">
          <button
            onClick={() => {
              setShowSearch(!showSearch);
              setShowProfile(false);
            }}
            className="flex items-center justify-center pr-3 border-r border-purple-800/40 w-1/2"
          >
            <Search className="w-5 h-5 text-purple-300 hover:text-purple-400 transition-colors" />
          </button>

          <button
            onClick={() => {
              setShowProfile(!showProfile);
              setShowSearch(false);
            }}
            className="flex items-center justify-center pl-3 w-1/2"
          >
            <User className="w-5 h-5 text-purple-300 hover:text-purple-400 transition-colors" />
          </button>
        </div>
      </div>

      {/* Popups */}
      {showProfile && <ProfilePopup onClose={() => setShowProfile(false)} />}

      {showSearch && (
        <SearchSidebar
          games={games}
          onSelectGame={(g) => navigate(`/game/${g.id}`)}  
          onClose={() => setShowSearch(false)}             
        />
      )}
    </>
  );
};

export default TopBox;
