import "./App.css";
import { useState, useEffect } from "react";
import { IoSunnyOutline } from "react-icons/io5";
import { PiMoonStars } from "react-icons/pi";
import FolderMusicPlayer from "./Components/Offlinemusic/FolderMusicPlayer";

function App() {
  const [Dark, setDark] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme === "true";
  });

  useEffect(() => {
    localStorage.setItem("darkMode", Dark);
  }, [Dark]);

  const handleTheme = () => setDark(!Dark);

  return (
    <div className={Dark ? "min-h-screen bg-gray-950 text-white" : "min-h-screen bg-white text-black"}>
      {/* Theme Button */}
      <div className="py-5 px-5 flex justify-end">
        <button
          className="flex justify-center items-center px-2 py-2 border border-gray-700 rounded-full"
          onClick={handleTheme}
        >
          {Dark ? <IoSunnyOutline className="text-amber-500" /> : <PiMoonStars />}
        </button>
      </div>

      {/* Music Player */}
      <FolderMusicPlayer />
    </div>
  );
}

export default App;
