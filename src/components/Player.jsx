import React from 'react';
import { Play, Shuffle, SkipBack, SkipForward, Repeat, Mic, ListMusic, MonitorSpeaker, Volume2, Maximize2, Heart } from 'lucide-react';

const Player = ({ currentSong }) => {
  if (!currentSong) return null;

  return (
    <footer className="h-24 bg-black border-t border-[#282828] flex items-center justify-between px-4 fixed bottom-0 w-full z-50">
       
       {/* Left: Song Info */}
       <div className="flex items-center gap-4 w-[30%]">
          <img src={currentSong.img} alt="Cover" className="h-14 w-14 rounded-md" />
          <div className="flex flex-col justify-center">
             <span className="text-sm font-medium hover:underline cursor-pointer text-white">{currentSong.title}</span>
             <span className="text-xs text-gray-400 hover:underline cursor-pointer hover:text-white">{currentSong.artist}</span>
          </div>
          <Heart size={16} className="text-green-500 ml-2 cursor-pointer hover:scale-110" fill="currentColor"/>
       </div>

       {/* Center: Controls */}
       <div className="flex flex-col items-center w-[40%] gap-2">
          <div className="flex items-center gap-6">
             <Shuffle size={16} className="text-green-500 cursor-pointer hover:text-green-400" />
             <SkipBack size={20} className="text-gray-300 cursor-pointer hover:text-white" fill="currentColor" />
             <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition">
                <Play size={16} fill="black" className="text-black ml-0.5" />
             </div>
             <SkipForward size={20} className="text-gray-300 cursor-pointer hover:text-white" fill="currentColor" />
             <Repeat size={16} className="text-gray-400 cursor-pointer hover:text-white" />
          </div>
          <div className="flex items-center gap-2 w-full max-w-md text-xs font-medium text-gray-400">
             <span>0:00</span>
             <div className="flex-1 h-1 bg-[#4d4d4d] rounded-full overflow-hidden cursor-pointer group">
                <div className="w-0 h-full bg-white group-hover:bg-green-500 relative"></div>
             </div>
             <span>{currentSong.duration}</span>
          </div>
       </div>

       {/* Right: Volume/Extras */}
       <div className="flex items-center justify-end gap-3 w-[30%] text-gray-400">
          <Mic size={16} className="cursor-pointer hover:text-white" />
          <ListMusic size={16} className="cursor-pointer hover:text-white" />
          <MonitorSpeaker size={16} className="cursor-pointer hover:text-white" />
          <div className="flex items-center gap-2 w-24 group">
             <Volume2 size={16} className="cursor-pointer hover:text-white" />
             <div className="flex-1 h-1 bg-[#4d4d4d] rounded-full overflow-hidden cursor-pointer">
                <div className="w-2/3 h-full bg-white group-hover:bg-green-500"></div>
             </div>
          </div>
          <Maximize2 size={16} className="cursor-pointer hover:text-white" />
       </div>

    </footer>
  );
};

export default Player;