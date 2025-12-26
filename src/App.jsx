import { Routes, Route } from "react-router-dom";
import PixelBlast from "./components/PixelBlast";
import TopBox from "./components/TopBox";
import GamesGrid from "./components/GamesGrid";
import GamePage from "./components/GamePage";

function App() {
  return (
    <div className="w-full h-screen relative bg-black flex justify-center items-center">
      <div style={{ width: "100%", height: "100%", position: "relative" }}>
        <PixelBlast
          variant="circle"
          pixelSize={7}
          color="#B19EEF"
          patternScale={4}
          patternDensity={1.5}
          pixelSizeJitter={0.8}
          enableRipples
          rippleSpeed={0.5}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          speed={0.8}
          edgeFade={0.05}
          transparent
        />
      </div>

      <div className="absolute flex flex-col justify-center items-center w-full">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <TopBox />
                <div className="mt-6 w-full flex justify-center">
                  <div className="w-[90%]">
                    <GamesGrid />
                  </div>
                </div>
              </>
            }
          />
          <Route path="/play/:gameId" element={<GamePage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
