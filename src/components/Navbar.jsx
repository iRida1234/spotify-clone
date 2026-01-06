import React from "react";
import { 
  Home, 
  Search, 
  Bell, 
  ArrowDownToLine, 
  Archive, // Using this for the browse/collection icon
  Users 
} from "lucide-react";

export default function Navbar() {
  return (
    // Main Container
    <nav className="flex items-center justify-between bg-black p-2 h-16 gap-2 sticky top-0 z-50">
      
      {/* --- LEFT SECTION: Logo & Home --- */}
      <div className="flex items-center gap-2">
        {/* Spotify Logo SVG */}
        <div className="mr-2 cursor-pointer">
          <svg viewBox="0 0 236.22 236.22" className="w-8 h-8" fill="white">
            <path
              fill="#1ED760"
              d="M118.11,0C52.99,0,0,52.99,0,118.11c0,65.12,52.99,118.11,118.11,118.11c65.12,0,118.11-52.99,118.11-118.11 C236.22,52.99,183.23,0,118.11,0 M172.47,169.9c-2.52,4.14-7.79,5.43-11.93,2.91c-32.73-19.98-73.92-24.5-122.5-13.43 c-4.66,1.06-9.35-1.85-10.41-6.51c-1.06-4.66,1.85-9.35,6.51-10.41c52.88-12.06,98.66-6.91,135.43,15.52 C173.74,159.99,174.99,165.76,172.47,169.9 M187.6,137.64c-3.16,5.13-9.92,6.77-15.05,3.61c-37.56-23.08-94.8-29.76-139.19-16.29 c-5.69,1.72-11.75-1.44-13.48-7.13c-1.72-5.69,1.44-11.75,7.13-13.48c50.37-15.28,112.98-7.77,156.98,19.29 C189.23,126.79,190.76,133.51,187.6,137.64 M188.94,104.53c-45.04-26.74-119.34-29.21-162.29-15.91C20.08,90.67,13.1,85.1,14.67,78.53 c1.56-6.57,8.32-10.59,14.89-9.03c48.83-15.11,130.34-12.22,182.25,18.6c5.93,3.52,7.88,11.17,4.36,17.1 C212.65,111.13,204.87,114.05,188.94,104.53"
            />
          </svg>
        </div>
        
        {/* Home Button */}
        <div className="bg-[#1f1f1f] p-3 rounded-full cursor-pointer hover:scale-105 transition-transform">
          <Home size={24} className="text-white" />
        </div>
      </div>

      {/* --- CENTER SECTION: Search Bar --- */}
      <div className="flex-1 max-w-125 hidden md:block group">
        <div className="bg-[#1f1f1f] hover:bg-[#2a2a2a] group-focus-within:bg-[#2a2a2a]  border border-transparent rounded-full px-4 py-3 flex items-center gap-3 transition-all ease-in-out duration-300">
          <Search size={22} className="text-[#b3b3b3] group-hover:text-white transition-colors" />
          
          <input 
            type="text" 
            placeholder="What do you want to play?" 
            className="bg-transparent border-none outline-none text-white w-full placeholder-[#b3b3b3] text-sm font-normal"
          />

          {/* Right side of search bar */}
          <div className="flex items-center gap-3 border-l border-[#404040] pl-3">
            {/* Keyboard Shortcuts */}
            <div className="hidden lg:flex items-center gap-1 text-[#b3b3b3]">
              <span className="border border-[#404040] rounded px-1.5 py-0.5 text-[10px] font-medium">Ctrl</span>
              <span className="border border-[#404040] rounded px-1.5 py-0.5 text-[10px] font-medium">K</span>
            </div>
            
            {/* Browse Icon */}
            <Archive size={20} className="text-[#b3b3b3] hover:text-white cursor-pointer hover:scale-105" />
          </div>
        </div>
      </div>

      {/* --- RIGHT SECTION: Buttons & Profile --- */}
      <div className="flex items-center gap-4">
        {/* Explore Premium */}
        <button className="hidden xl:block bg-white text-black text-sm font-bold px-4 py-1.5 rounded-full hover:scale-105 transition-transform">
          Explore Premium
        </button>

        {/* Install App */}
        <button className="flex items-center gap-1.5 text-sm font-bold text-[#b3b3b3] hover:text-white transition-colors cursor-pointer">
          <ArrowDownToLine size={18} />
          <span className="hidden lg:block">Install App</span>
        </button>

        {/* Notification Bell */}
        <div className="p-2 cursor-pointer hover:bg-[#1f1f1f] rounded-full transition-colors">
          <Bell size={18} className="text-[#b3b3b3] hover:text-white" />
        </div>

        {/* User Profile */}
        <div className="bg-[#509bf5] w-8 h-8 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 border-[3px] border-black p-4 box-content transition-transform">
           <span className="text-black font-bold text-sm">A</span>
        </div>
      </div>

    </nav>
  );
}