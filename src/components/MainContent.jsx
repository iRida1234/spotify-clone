import React from 'react';
import { ChevronLeft, ChevronRight, ArrowDownCircle, Heart, Play, Shuffle, ListMusic, Clock } from 'lucide-react';
import SongRow from './SongRow';

const MainContent = ({ songs }) => {
  return (
    <main className="flex-1 bg-[#121212] rounded-lg overflow-y-auto relative scrollbar-hide">
      
      {/* Top Bar (Navigation & User) */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-20">
         <div className="flex gap-2">
            <div className="w-8 h-8 bg-black/70 rounded-full flex items-center justify-center cursor-pointer hover:bg-black text-white">
               <ChevronLeft size={20} />
            </div>
            <div className="w-8 h-8 bg-black/70 rounded-full flex items-center justify-center cursor-pointer hover:bg-black text-white">
               <ChevronRight size={20} />
            </div>
         </div>
         <div className="flex items-center gap-4">
            <button className="bg-white text-black font-bold px-4 py-1.5 rounded-full text-sm hover:scale-105 transition">Explore Premium</button>
            <div className="flex items-center gap-1 bg-black/50 px-3 py-1.5 rounded-full text-white font-bold text-sm cursor-pointer hover:bg-black/70">
               <ArrowDownCircle size={16} /> Install App
            </div>
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-black font-bold border-2 border-black cursor-pointer">
               A
            </div>
         </div>
      </div>

      {/* Hero Header */}
      <div className="bg-linear-to-b from-purple-800 to-[#121212] p-6 pt-20 h-80 flex items-end gap-6">
         <div className="w-52 h-52 bg-linear-to-br from-indigo-700 to-purple-300 shadow-2xl shadow-black/50 flex items-center justify-center rounded-md transform transition hover:scale-105 cursor-pointer">
            <Heart size={80} fill="white" className="text-white drop-shadow-lg" />
         </div>
         <div className="flex flex-col gap-3">
            <span className="uppercase text-sm font-bold tracking-wider text-white">Playlist</span>
            <h1 className="text-8xl font-black text-white tracking-tighter">Liked Songs</h1>
            <div className="flex items-center gap-2 text-sm font-medium mt-2 text-white">
               <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-black text-xs font-bold">A</div>
               <span className="hover:underline cursor-pointer">Amsubscriptions</span>
               <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
               <span>{songs.length} songs</span>
            </div>
         </div>
      </div>

      {/* Action Bar */}
      <div className="px-6 py-4 flex items-center justify-between">
         <div className="flex items-center gap-6">
            <button className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:scale-105 hover:bg-green-400 transition shadow-lg text-black">
               <Play fill="black" size={28} className="ml-1" />
            </button>
            <Shuffle size={24} className="text-gray-400 hover:text-white cursor-pointer transition" />
            <ArrowDownCircle size={24} className="text-gray-400 hover:text-white cursor-pointer transition" />
         </div>
         <div className="flex items-center gap-4 text-sm text-gray-400">
            <span className="hover:text-white cursor-pointer">List</span>
            <ListMusic size={20} className="hover:text-white cursor-pointer" />
         </div>
      </div>

      {/* Song List Table */}
      <div className="px-6">
         {/* Header Row */}
         <div className="grid grid-cols-[16px_4fr_3fr_2fr_minmax(50px,1fr)] gap-4 border-b border-[#2a2a2a] pb-2 mb-4 text-sm text-gray-400 sticky top-16 bg-[#121212] z-10 font-medium">
            <span className="text-center">#</span>
            <span>Title</span>
            <span>Album</span>
            <span>Date added</span>
            <span className="flex justify-end"><Clock size={16}/></span>
         </div>

         {/* Rows */}
         {songs.map((song, index) => (
            <SongRow key={song.id} song={song} index={index} />
         ))}
         
         {/* Bottom Spacer */}
         <div className="h-32"></div>
      </div>
    </main>
  );
};

export default MainContent;