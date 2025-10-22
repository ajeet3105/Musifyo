import React, { useState, useRef, useEffect } from "react";
import { set, get } from "idb-keyval";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";

const FolderMusicPlayer = React.memo(function FolderMusicPlayer() {
  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const audioRef = useRef();

  // Load songs from IndexedDB on mount
  useEffect(() => {
    get("offlineSongs").then((savedFiles) => {
      if (savedFiles?.length) setSongs(savedFiles);
    });
  }, []);

  // Handle folder selection
  const handleFolder = async (e) => {
    const filesArray = Array.from(e.target.files)
      .filter((file) => file.type.startsWith("audio/"))
      .sort((a, b) => a.name.localeCompare(b.name));

    setSongs(filesArray);
    setCurrentIndex(0);

    await set("offlineSongs", filesArray);
  };

  const handleNext = () => {
    if (songs.length > 0)
      setCurrentIndex((prev) => (prev + 1) % songs.length);
  };

  const handlePrev = () => {
    if (songs.length > 0)
      setCurrentIndex((prev) => (prev - 1 + songs.length) % songs.length);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 transition-all duration-300">
      <h1 className="text-3xl font-bold mb-4 text-blue-600">🎵 My Musifyo Player</h1>

      {/* Folder Selector*/}
      <input
        type="file"
        webkitdirectory="true"
        directory=""
        accept="audio/*"
        onChange={handleFolder}
        className="mb-4 p-2 rounded border bg-white text-black"
      />

      {/* Current Song */}
      {songs.length > 0 && (
        <>
          <p className="text-lg mb-2 font-semibold">{songs[currentIndex].name}</p>

          <div className="w-full max-w-md rounded-xl shadow-xl">
            <AudioPlayer
              ref={audioRef}
              src={URL.createObjectURL(songs[currentIndex])}
              showSkipControls={true}
              showJumpControls={false}
              autoPlayAfterSrcChange={true} 
              onClickNext={handleNext}
              onClickPrevious={handlePrev}
              onEnded={handleNext}
            />
          </div>
        </>
      )}

      {/* Playlist */}
      {songs.length > 0 && (
        <ul className="mt-6 space-y-1 w-72 text-sm">
          {songs.map((song, index) => (
            <li
              key={index}
              className={`p-2 rounded cursor-pointer truncate transition-all ${
                index === currentIndex
                  ? "bg-blue-400"
                  : "bg-gray-200 text-black"
              }`}
              onClick={() => setCurrentIndex(index)}
            >
              {song.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
});

export default FolderMusicPlayer;
