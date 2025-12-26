import React, { useState, useEffect } from "react";
import { games } from "../data/games";

const SearchSidebar = ({ onClose, games = [], onSelectGame }) => {
  const [query, setQuery] = useState("");
  const [filteredGames, setFilteredGames] = useState([]);
  const [recent, setRecent] = useState([]);

  // Filter games based on search query
  useEffect(() => {
    if (!query.trim()) {
      setFilteredGames([]);
      return;
    }

    const results = games.filter((game) =>
      game.name.toLowerCase().includes(query.toLowerCase())
    );

    setFilteredGames(results);
  }, [query, games]);

  // Add a recent search entry
  const addRecentSearch = (text) => {
    setRecent((prev) => {
      const updated = [text, ...prev.filter((item) => item !== text)];
      return updated.slice(0, 5); // keep latest 5
    });
  };

  const handleSelectGame = (game) => {
    addRecentSearch(game.name);
    onSelectGame(game);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex justify-end z-50 bg-black/40 backdrop-blur-sm">
      <div className="h-full w-[420px] bg-[#0d0b14] text-purple-200 shadow-[0_0_30px_rgba(139,92,246,0.3)] border-l border-purple-700/40 p-6 overflow-y-auto 
        translate-x-0 animate-slideIn transition-transform duration-300 ease-in-out">

        {/* Close */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-semibold text-purple-300">Search</h2>
          <button
            onClick={onClose}
            className="text-purple-400 hover:text-purple-300 transition-colors text-2xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search games..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full p-3 bg-[#1a1326] text-purple-200 border border-purple-800 rounded-lg 
          focus:outline-none focus:border-purple-500 placeholder-purple-500/50"
        />

        {/* Divider */}
        <div className="my-6 border-t border-purple-800/40"></div>

        {/* Recent Searches */}
        {recent.length > 0 && (
          <div>
            <h3 className="text-lg font-medium text-purple-300 mb-3">Recent Searches</h3>
            <ul className="space-y-2">
              {recent.map((item, i) => (
                <li
                  key={i}
                  onClick={() => setQuery(item)}
                  className="hover:text-purple-300 cursor-pointer transition-colors"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="my-6 border-t border-purple-800/40"></div>
          </div>
        )}

        {/* Search Results */}
        {query.trim() && (
          <div>
            <h3 className="text-lg font-medium text-purple-300 mb-3">Results</h3>

            {filteredGames.length === 0 ? (
              <p className="text-purple-400/70">No games found.</p>
            ) : (
              <div className="space-y-3">
                {filteredGames.map((game) => (
                  <div
                    key={game.id}
                    onClick={() => handleSelectGame(game)}
                    className="flex items-center gap-3 hover:bg-[#1a1326] p-2 rounded-lg cursor-pointer transition-colors"
                  >
                    <div className="w-10 h-10 bg-purple-800/40 rounded-lg"></div>
                    <div>
                      <p className="font-semibold">{game.name}</p>
                      <p className="text-xs text-purple-400/70">{game.genre}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchSidebar;
