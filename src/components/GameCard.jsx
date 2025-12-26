import React from "react";

const GameCard = ({ title, image, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="
        group relative aspect-[4/3] w-full max-w-[220px]
        overflow-hidden rounded-2xl cursor-pointer 
        bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]
        border border-purple-800/40 shadow-lg
        transition-all duration-500 ease-out
        hover:scale-105 hover:shadow-[0_0_25px_#b19eef80]
        hover:border-purple-400/80 hover:z-10
      "
    >
      <img
        src={image}
        alt={title}
        className="
          w-full h-full object-cover rounded-2xl
          transition-all duration-500 ease-out
          group-hover:brightness-110 group-hover:scale-110
        "
      />
      <div
        className="
          absolute inset-0 bg-gradient-to-t 
          from-black/70 via-black/40 to-transparent
          opacity-80 group-hover:opacity-90 transition-opacity duration-300
        "
      />
      <div
        className="
          absolute bottom-0 w-full text-center py-2
          text-white font-semibold text-sm tracking-wide
          bg-black/50 backdrop-blur-sm
          border-t border-purple-500/40
          group-hover:text-purple-300
        "
      >
        {title}
      </div>
    </div>
  );
};

export default GameCard;
