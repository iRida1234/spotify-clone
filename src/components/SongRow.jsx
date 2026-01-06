import React from 'react';
import { Play, Heart, MoreHorizontal } from 'lucide-react';

const SongRow = ({ song, index }) => {
  return (
    <div className="grid grid-cols-[16px_4fr_3fr_2fr_minmax(50px,1fr)] gap-4 items-center hover:bg-[#2a2a2a] p-2 rounded-md group cursor-pointer transition text-gray-400 hover:text-white">
      {/* Index / Play Button */}
      <span className="text-center group-hover:hidden text-gray-400">{index + 1}</span>
      <span className="hidden group-hover:block text-center text-white"><Play size={12} fill="white"/></span>
      
      {/* Title & Artist */}
      <div className="flex items-center gap-3">
        <img src={song.img} alt={song.title} className="w-10 h-10 rounded-sm" />
        <div className="flex flex-col">
          <span className="text-white font-medium hover:underline">{song.title}</span>
          <span className="text-sm text-gray-400 group-hover:text-white transition hover:underline">{song.artist}</span>
        </div>
      </div>
      
      {/* Album */}
      <span className="transition hover:underline truncate text-sm">{song.album}</span>
      
      {/* Date */}
      <span className="truncate text-sm">{song.dateAdded}</span>
      
      {/* Duration & Actions */}
      <div className="flex items-center justify-end gap-4">
        <Heart size={16} className="opacity-0 group-hover:opacity-100 text-green-500 transition cursor-pointer" />
        <span className="text-sm mr-2 font-mono">{song.duration}</span>
        <MoreHorizontal size={16} className="opacity-0 group-hover:opacity-100 hover:text-white cursor-pointer" />
      </div>
    </div>
  );
};

export default SongRow;