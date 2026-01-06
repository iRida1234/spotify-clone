import React from 'react';
// Removed 'Home' and 'Search' from imports since they are removed from the UI
import { Library, Plus, ArrowRight, Heart, ListMusic, Search } from 'lucide-react'; 

const Sidebar = ({ playlists }) => {
  return (
    <aside className="w-87.5 flex flex-col gap-2 h-full">
      {/* REMOVED: The "Navigation" div (Home/Search) was here.
         Now the Library takes up the full height of the sidebar.
      */}

      {/* Library */}
      <div className="bg-[#121212] rounded-lg flex-1 flex flex-col overflow-hidden">
        <div className="p-4 flex items-center justify-between shadow-md z-10">
          <div className="flex items-center gap-2 text-gray-400 hover:text-white cursor-pointer transition">
            <Library size={24} />
            <span className="font-bold">Your Library</span>
          </div>
          <div className="flex gap-2 text-gray-400">
            <Plus size={20} className="hover:text-white cursor-pointer" />
            <ArrowRight size={20} className="hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Pills */}
        <div className="px-4 pb-2 flex gap-2">
          <span className="bg-[#2a2a2a] px-3 py-1 rounded-full text-sm text-white cursor-pointer hover:bg-[#3a3a3a]">Playlists</span>
          <span className="bg-[#2a2a2a] px-3 py-1 rounded-full text-sm text-white cursor-pointer hover:bg-[#3a3a3a]">Artists</span>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-2 scrollbar-hide">
           {/* Recents Header */}
          <div className="flex justify-between items-center px-2 mb-2 text-sm text-gray-400">
             <Search size={16} className="cursor-pointer hover:text-white"/>
             <span className="flex items-center gap-1 cursor-pointer hover:text-white">Recents <ListMusic size={16}/></span>
          </div>

          {/* Liked Songs Entry */}
          <div className="flex items-center gap-3 p-2 rounded-md hover:bg-[#1a1a1a] cursor-pointer group mb-1">
             <div className="w-12 h-12 bg-linear-to-br from-indigo-700 to-blue-300 rounded-md flex items-center justify-center">
                <Heart size={20} fill="white" className="text-white" />
             </div>
             <div>
                <h3 className="text-white font-medium group-hover:text-green-500 transition">Liked Songs</h3>
                <p className="text-sm text-gray-400">Playlist • 12 songs</p>
             </div>
          </div>

          {/* Render Playlists */}
          {playlists.map((playlist) => (
            <div key={playlist.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-[#1a1a1a] cursor-pointer">
              <img src={playlist.img} alt={playlist.name} className="w-12 h-12 rounded-md object-cover" />
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-medium truncate">{playlist.name}</h3>
                <p className="text-sm text-gray-400 truncate">Playlist • {playlist.owner}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;