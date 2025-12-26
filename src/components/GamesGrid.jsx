import React from "react";
import { useNavigate } from "react-router-dom";
import GameCard from "./GameCard";

import { games } from "../data/games";


const GamesGrid = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full mt-8 px-6">
      <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center">
        {games.map((game) => (
          <GameCard
            key={game.id}
            title={game.title}
            image={game.image}
            onClick={() => navigate(`/play/${game.id}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default GamesGrid;
