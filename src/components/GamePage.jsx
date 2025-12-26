import React, { useRef, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Maximize, Minimize } from "lucide-react";
import { games } from "../data/games";

const GamePage = () => {
  const { gameId } = useParams();
  const navigate = useNavigate();

  const iframeRef = useRef(null);
  const iframeWrapperRef = useRef(null);

  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentGame = games.find((g) => g.id === gameId);

  // Disable scrolling
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = originalOverflow);
  }, []);

  // Auto-focus iframe
  const handleIframeLoad = () => {
    iframeRef.current?.focus();
  };

  // Listen for ESC exit
  useEffect(() => {
    const handler = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const toggleFullscreen = () => {
    const el = iframeWrapperRef.current;

    if (!isFullscreen) {
      // Enter fullscreen
      if (el.requestFullscreen) el.requestFullscreen();
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      else if (el.msRequestFullscreen) el.msRequestFullscreen();
    } else {
      // Exit fullscreen
      if (document.exitFullscreen) document.exitFullscreen();
    }
  };

  return (
    <div className="flex bg-black min-h-screen text-white">
      {/* Sidebar */}
      <div
        className="w-20 bg-[#111] flex flex-col items-center py-6 space-y-4 border-r border-purple-800/30 
                overflow-y-auto overflow-x-hidden scrollbar-none"
      >
        {/* Game Icons */}
        {games.map((game) => (
          <img
            key={game.id}
            src={game.image}
            alt={game.title}
            title={game.title}
            onClick={() => navigate(`/play/${game.id}`)}
            className={`w-12 h-12 rounded-xl object-cover cursor-pointer hover:scale-110 transition-all ${
              gameId === game.id ? "ring-2 ring-purple-500" : ""
            }`}
          />
        ))}
      </div>

      {/* Main Game Area */}
      <div className="w-300 flex-1 flex justify-center items-center bg-gradient-to-br from-black to-purple-950 relative">
        {currentGame ? (
          <div
            ref={iframeWrapperRef}
            className="relative w-[90%] h-[95%] rounded-2xl shadow-lg border border-purple-500 overflow-auto"
          >
            {/* Fullscreen Icon Button */}
            <button
              onClick={toggleFullscreen}
              className="absolute top-3 right-6 bg-black/40 p-2 rounded-lg hover:bg-black/60 transition backdrop-blur-sm"
            >
              {isFullscreen ? (
                <Minimize className="w-5 h-5 text-purple-300" />
              ) : (
                <Maximize className="w-5 h-5 text-purple-300" />
              )}
            </button>

            <iframe
              ref={iframeRef}
              src={`/games/${currentGame.id}/index.html`}
              title={currentGame.title}
              className="w-full h-full"
              tabIndex="0"
              onLoad={handleIframeLoad}
            />
          </div>
        ) : (
          <p className="text-gray-400 text-lg">Game not found.</p>
        )}
      </div>
    </div>
  );
};

export default GamePage;
