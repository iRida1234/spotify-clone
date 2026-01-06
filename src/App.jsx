import React, { useState, useEffect, useRef } from 'react';
import { 
  Library, Plus, ArrowRight, Heart, ListMusic,
  Play, Shuffle, SkipBack, SkipForward, Repeat, 
  Mic, MonitorSpeaker, Volume2, Maximize2,
  Clock, ArrowDownCircle, MoreHorizontal, Pause,
  Home, Search, Bell, Archive, ArrowDownToLine,
  Instagram, Twitter, Facebook, Menu, 
  Laptop, Smartphone, Gamepad, Tv, Speaker, Car, Watch
} from 'lucide-react';

// ==========================================
// 1. UTILITIES & STYLES
// ==========================================

const formatTime = (time) => {
  if (time && !isNaN(time)) {
    const minutes = Math.floor(time / 60);
    const formatMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
    const seconds = Math.floor(time % 60);
    const formatSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `${formatMinutes}:${formatSeconds}`;
  }
  return '00:00';
};

const HideScrollStyles = () => (
  <style>{`
    .scrollbar-hide::-webkit-scrollbar { display: none; }
    .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
  `}</style>
);

// ==========================================
// 2. LANDING PAGE (Exact Replica of Screenshots)
// ==========================================

const LandingView = ({ onNavigateLogin }) => {
  return (
    <div className="bg-black min-h-screen font-sans text-white overflow-y-auto">
      
      {/* 1. NAVBAR */}
      <nav className="bg-black py-5 px-6 md:px-20 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2 cursor-pointer">
           <svg viewBox="0 0 236.22 236.22" className="w-8 h-8" fill="white">
            <path fill="#ffffff" d="M118.11,0C52.99,0,0,52.99,0,118.11c0,65.12,52.99,118.11,118.11,118.11c65.12,0,118.11-52.99,118.11-118.11 C236.22,52.99,183.23,0,118.11,0 M172.47,169.9c-2.52,4.14-7.79,5.43-11.93,2.91c-32.73-19.98-73.92-24.5-122.5-13.43 c-4.66,1.06-9.35-1.85-10.41-6.51c-1.06-4.66,1.85-9.35,6.51-10.41c52.88-12.06,98.66-6.91,135.43,15.52 C173.74,159.99,174.99,165.76,172.47,169.9 M187.6,137.64c-3.16,5.13-9.92,6.77-15.05,3.61c-37.56-23.08-94.8-29.76-139.19-16.29 c-5.69,1.72-11.75-1.44-13.48-7.13c-1.72-5.69,1.44-11.75,7.13-13.48c50.37-15.28,112.98-7.77,156.98,19.29 C189.23,126.79,190.76,133.51,187.6,137.64 M188.94,104.53c-45.04-26.74-119.34-29.21-162.29-15.91C20.08,90.67,13.1,85.1,14.67,78.53 c1.56-6.57,8.32-10.59,14.89-9.03c48.83-15.11,130.34-12.22,182.25,18.6c5.93,3.52,7.88,11.17,4.36,17.1 C212.65,111.13,204.87,114.05,188.94,104.53"/>
          </svg>
          <span className="text-2xl font-bold tracking-tighter">Spotify</span>
        </div>
        <div className="hidden md:flex items-center gap-9 font-bold text-[15px]">
          <span className="hover:text-[#1ed760] cursor-pointer">Premium plans</span>
          <span className="hover:text-[#1ed760] cursor-pointer">Support</span>
          <span className="hover:text-[#1ed760] cursor-pointer">Download</span>
          <span className="hover:text-[#1ed760] cursor-pointer">Sign up</span>
          <span onClick={onNavigateLogin} className="hover:text-[#1ed760] cursor-pointer">Log in</span>
        </div>
        <div className="md:hidden"><Menu size={28} /></div>
      </nav>

      {/* 2. HERO SECTION (Girl with Headphones) */}
      <div className="relative h-150 flex items-center justify-center overflow-hidden bg-[#191919]">
    

        <div className="relative z-10 text-center px-4 mt-8 flex flex-col items-center">
          <h1 className="text-5xl md:text-[88px] font-bold mb-6 tracking-tighter leading-tight">Download Spotify</h1>
          <p className="text-lg md:text-xl font-medium mb-10 max-w-lg">Play millions of songs on your device.</p>
          
          <div className="flex flex-col items-center gap-4">
            {/* Microsoft Store Button */}
            <button className="bg-white text-black px-6 py-3 rounded-full font-bold text-sm hover:scale-105 transition flex items-center gap-3 shadow-lg">
             
              <div className="text-left leading-tight">
                 <span className="block text-[10px] uppercase">Download from the</span>
                 <span className="block text-base font-bold">Microsoft Store</span>
              </div>
            </button>
            
            <span className="text-xs text-gray-300 underline cursor-pointer hover:text-white mt-2">
              Download directly from Spotify
            </span>
          </div>
        </div>
      </div>

      {/* 3. WHITE SECTION (App Stores) */}
      <div className="bg-white text-black py-24 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Listen on mobile and tablet, too</h2>
        <p className="mb-10 font-medium text-lg">Using Spotify on your phone or tablet is free, easy, and fun.</p>
        
        <div className="flex flex-wrap justify-center gap-4">
           {/* Apple Store */}
           <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-3 hover:bg-gray-800 transition">
              <div className="text-3xl"></div>
              <div className="text-left leading-none">
                <div className="text-[10px] font-medium">Download on the</div>
                <div className="text-lg font-bold">App Store</div>
              </div>
           </button>
           
           {/* Google Play */}
           <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-3 hover:bg-gray-800 transition">
              <div className="text-2xl text-[#3DDC84] font-bold">▶</div>
              <div className="text-left leading-none">
                <div className="text-[10px] font-medium uppercase">Get it on</div>
                <div className="text-lg font-bold">Google Play</div>
              </div>
           </button>

           {/* Microsoft */}
           <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-3 hover:bg-gray-800 transition">
                <div className="text-left leading-none">
                <div className="text-[10px] font-medium">Get it from</div>
                <div className="text-lg font-bold">Microsoft</div>
              </div>
           </button>
        </div>
      </div>

      {/* 4. PURPLE SECTION (One Account) */}
      <div className="bg-[#5915d3] py-16 px-6 text-center relative overflow-hidden flex flex-col items-center">
        {/* Decorative Circles/Graphics (simulating the cherry image) */}
        <div className="absolute left-0 top-10 opacity-20">
           <div className="w-64 h-64 bg-red-500 rounded-full blur-3xl"></div>
        </div>
        <div className="absolute right-0 bottom-10 opacity-20">
           <div className="w-64 h-64 bg-red-500 rounded-full blur-3xl"></div>
        </div>

        <h2 className="text-3xl md:text-[40px] font-bold mb-10 relative z-10 tracking-tight">One account, listen everywhere</h2>
        
        {/* Device List */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 font-bold text-sm md:text-base relative z-10 uppercase tracking-widest text-white/90">
          <span className="hover:text-white cursor-default">Mobile</span>
          <span className="hover:text-white cursor-default">Computer</span>
          <span className="hover:text-white cursor-default">Tablet</span>
          <span className="hover:text-white cursor-default">Car</span>
          <span className="hover:text-white cursor-default">PlayStation®</span>
          <span className="hover:text-white cursor-default">Xbox</span>
          <span className="hover:text-white cursor-default">TV</span>
          <span className="hover:text-white cursor-default">Speaker</span>
          <span onClick={onNavigateLogin} className="hover:text-white cursor-pointer underline decoration-2 underline-offset-4">Web Player</span>
        </div>
      </div>

      {/* 5. FOOTER */}
      <div className="bg-black pt-20 pb-12 px-6 md:px-20">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-20">
          <div className="flex items-start">
             <svg viewBox="0 0 236.22 236.22" className="w-8 h-8" fill="white">
                <path fill="#ffffff" d="M118.11,0C52.99,0,0,52.99,0,118.11c0,65.12,52.99,118.11,118.11,118.11c65.12,0,118.11-52.99,118.11-118.11 C236.22,52.99,183.23,0,118.11,0 M172.47,169.9c-2.52,4.14-7.79,5.43-11.93,2.91c-32.73-19.98-73.92-24.5-122.5-13.43 c-4.66,1.06-9.35-1.85-10.41-6.51c-1.06-4.66,1.85-9.35,6.51-10.41c52.88-12.06,98.66-6.91,135.43,15.52 C173.74,159.99,174.99,165.76,172.47,169.9 M187.6,137.64c-3.16,5.13-9.92,6.77-15.05,3.61c-37.56-23.08-94.8-29.76-139.19-16.29 c-5.69,1.72-11.75-1.44-13.48-7.13c-1.72-5.69,1.44-11.75,7.13-13.48c50.37-15.28,112.98-7.77,156.98,19.29 C189.23,126.79,190.76,133.51,187.6,137.64 M188.94,104.53c-45.04-26.74-119.34-29.21-162.29-15.91C20.08,90.67,13.1,85.1,14.67,78.53 c1.56-6.57,8.32-10.59,14.89-9.03c48.83-15.11,130.34-12.22,182.25,18.6c5.93,3.52,7.88,11.17,4.36,17.1 C212.65,111.13,204.87,114.05,188.94,104.53"/>
             </svg>
             <span className="text-xl font-bold ml-2 tracking-tighter">Spotify</span>
          </div>

          <div className="flex flex-wrap gap-10 md:gap-28 text-[15px]">
            <div className="flex flex-col gap-5">
              <h3 className="text-[#919496] font-black text-xs tracking-widest uppercase">Company</h3>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">About</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Jobs</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">For the Record</span>
            </div>
            <div className="flex flex-col gap-5">
              <h3 className="text-[#919496] font-black text-xs tracking-widest uppercase">Communities</h3>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">For Artists</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Developers</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Advertising</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Investors</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Vendors</span>
            </div>
            <div className="flex flex-col gap-5">
              <h3 className="text-[#919496] font-black text-xs tracking-widest uppercase">Useful links</h3>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Support</span>
              <span onClick={onNavigateLogin} className="hover:text-[#1ed760] cursor-pointer font-medium">Web Player</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Free Mobile App</span>
            </div>
            <div className="flex flex-col gap-5">
              <h3 className="text-[#919496] font-black text-xs tracking-widest uppercase">Spotify Plans</h3>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Premium Individual</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Premium Duo</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Premium Family</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Premium Student</span>
              <span className="hover:text-[#1ed760] cursor-pointer font-medium">Spotify Free</span>
            </div>
          </div>

          <div className="flex gap-4 self-start">
            <div className="w-12 h-12 bg-[#292929] rounded-full flex items-center justify-center hover:text-[#1ed760] cursor-pointer transition">
              <Instagram size={24} />
            </div>
            <div className="w-12 h-12 bg-[#292929] rounded-full flex items-center justify-center hover:text-[#1ed760] cursor-pointer transition">
              <Twitter size={24} />
            </div>
            <div className="w-12 h-12 bg-[#292929] rounded-full flex items-center justify-center hover:text-[#1ed760] cursor-pointer transition">
              <Facebook size={24} />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between text-xs text-[#919496] pt-4">
          <div className="flex flex-wrap gap-6">
            <span className="hover:text-[#1ed760] cursor-pointer">Legal</span>
            <span className="hover:text-[#1ed760] cursor-pointer">Safety & Privacy Center</span>
            <span className="hover:text-[#1ed760] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#1ed760] cursor-pointer">Cookies</span>
            <span className="hover:text-[#1ed760] cursor-pointer">About Ads</span>
            <span className="hover:text-[#1ed760] cursor-pointer">Accessibility</span>
          </div>
          <div className="mt-4 md:mt-0">© 2026 Spotify AB</div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3. LOGIN VIEW
// ==========================================

const LoginView = ({ onLoginSuccess }) => {
  return (
    <div className="bg-black min-h-screen flex flex-col items-center font-sans text-white">
      {/* Header */}
      <div className="w-full border-b border-[#292929] py-8 flex justify-center">
         <div className="flex items-center gap-2">
           <svg viewBox="0 0 236.22 236.22" className="w-10 h-10" fill="white">
            <path fill="#ffffff" d="M118.11,0C52.99,0,0,52.99,0,118.11c0,65.12,52.99,118.11,118.11,118.11c65.12,0,118.11-52.99,118.11-118.11 C236.22,52.99,183.23,0,118.11,0 M172.47,169.9c-2.52,4.14-7.79,5.43-11.93,2.91c-32.73-19.98-73.92-24.5-122.5-13.43 c-4.66,1.06-9.35-1.85-10.41-6.51c-1.06-4.66,1.85-9.35,6.51-10.41c52.88-12.06,98.66-6.91,135.43,15.52 C173.74,159.99,174.99,165.76,172.47,169.9 M187.6,137.64c-3.16,5.13-9.92,6.77-15.05,3.61c-37.56-23.08-94.8-29.76-139.19-16.29 c-5.69,1.72-11.75-1.44-13.48-7.13c-1.72-5.69,1.44-11.75,7.13-13.48c50.37-15.28,112.98-7.77,156.98,19.29 C189.23,126.79,190.76,133.51,187.6,137.64 M188.94,104.53c-45.04-26.74-119.34-29.21-162.29-15.91C20.08,90.67,13.1,85.1,14.67,78.53 c1.56-6.57,8.32-10.59,14.89-9.03c48.83-15.11,130.34-12.22,182.25,18.6c5.93,3.52,7.88,11.17,4.36,17.1 C212.65,111.13,204.87,114.05,188.94,104.53"/>
          </svg>
          <span className="text-2xl font-bold tracking-tight">Spotify</span>
        </div>
      </div>

      {/* Form */}
      <div className="bg-black w-full max-w-183.5 px-4 py-12 flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-10">Log in to Spotify</h1>
        
        <button className="w-full max-w-81 border border-[#727272] rounded-full py-3 font-bold text-sm hover:border-white mb-3 transition">Continue with Google</button>
        <button className="w-full max-w-81 border border-[#727272] rounded-full py-3 font-bold text-sm hover:border-white mb-3 transition">Continue with Facebook</button>

        
        <div className="w-full max-w-81 border-b border-[#292929] mb-8"></div>

        <div className="w-full max-w-81 flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold">Email or username</label>
            <input type="text" placeholder="Email or username" className="bg-[#121212] border border-[#727272] rounded-sm p-3 text-white focus:outline-none focus:border-white transition"/>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold">Password</label>
            <input type="password" placeholder="Password" className="bg-[#121212] border border-[#727272] rounded-sm p-3 text-white focus:outline-none focus:border-white transition"/>
          </div>
          
          <button 
            onClick={onLoginSuccess}
            className="bg-[#1ed760] text-black rounded-full py-3.5 font-bold text-base mt-4 hover:scale-105 hover:bg-[#1fdf64] transition text-center"
          >
            Log In
          </button>

          <p className="text-center text-sm underline mt-4 cursor-pointer hover:text-[#1ed760]">Forgot your password?</p>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. MAIN PLAYER COMPONENTS
// ==========================================

const PlayerNavbar = ({ onHomeClick, onLogout }) => {
  return (
    <nav className="flex items-center justify-between bg-black px-4 py-2 h-16 gap-4 sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="mr-2 cursor-pointer"><svg viewBox="0 0 236.22 236.22" className="w-8 h-8" fill="white"><path fill="#1ED760" d="M118.11,0C52.99,0,0,52.99,0,118.11c0,65.12,52.99,118.11,118.11,118.11c65.12,0,118.11-52.99,118.11-118.11 C236.22,52.99,183.23,0,118.11,0 M172.47,169.9c-2.52,4.14-7.79,5.43-11.93,2.91c-32.73-19.98-73.92-24.5-122.5-13.43 c-4.66,1.06-9.35-1.85-10.41-6.51c-1.06-4.66,1.85-9.35,6.51-10.41c52.88-12.06,98.66-6.91,135.43,15.52 C173.74,159.99,174.99,165.76,172.47,169.9 M187.6,137.64c-3.16,5.13-9.92,6.77-15.05,3.61c-37.56-23.08-94.8-29.76-139.19-16.29 c-5.69,1.72-11.75-1.44-13.48-7.13c-1.72-5.69,1.44-11.75,7.13-13.48c50.37-15.28,112.98-7.77,156.98,19.29 C189.23,126.79,190.76,133.51,187.6,137.64 M188.94,104.53c-45.04-26.74-119.34-29.21-162.29-15.91C20.08,90.67,13.1,85.1,14.67,78.53 c1.56-6.57,8.32-10.59,14.89-9.03c48.83-15.11,130.34-12.22,182.25,18.6c5.93,3.52,7.88,11.17,4.36,17.1 C212.65,111.13,204.87,114.05,188.94,104.53"/></svg></div>
        <div onClick={onHomeClick} className="bg-[#1f1f1f] p-3 rounded-full cursor-pointer hover:scale-105 transition-transform"><Home size={24} className="text-white" /></div>
      </div>
      <div className="flex-1 max-w-125 hidden md:block group">
        <div className="bg-[#1f1f1f] hover:bg-[#2a2a2a] group-focus-within:bg-[#2a2a2a]  border border-transparent rounded-full px-4 py-3 flex items-center gap-3 transition-all ease-in-out duration-300">
          <Search size={22} className="text-[#b3b3b3] group-hover:text-white transition-colors" /><input type="text" placeholder="What do you want to play?" className="bg-transparent border-none outline-none text-white w-full placeholder-[#b3b3b3] text-sm font-normal"/>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="hidden xl:block bg-white text-black text-sm font-bold px-4 py-1.5 rounded-full hover:scale-105 transition-transform">Explore Premium</button>
        <button className="flex items-center gap-1.5 text-sm font-bold text-[#b3b3b3] hover:text-white transition-colors cursor-pointer"><ArrowDownToLine size={18} /> <span className="hidden lg:block">Install App</span></button>
        <div className="p-2 cursor-pointer hover:bg-[#1f1f1f] rounded-full transition-colors"><Bell size={18} className="text-[#b3b3b3] hover:text-white" /></div>
        <div onClick={onLogout} className="bg-[#509bf5] w-8 h-8 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 border-[3px] border-black p-4 box-content transition-transform" title="Click to Log Out">
          <span className="text-black font-bold text-sm">A</span>
        </div>
      </div>
    </nav>
  );
}

const Sidebar = ({ playlists, onLikedSongsClick, isExpanded, toggleSidebar, likedSongsCount }) => (
  <aside className={`${isExpanded ? 'w-87.5' : 'w-18'} flex flex-col gap-2 h-full lg:flex transition-all duration-300 ease-in-out`}>
    <div className="bg-[#121212] rounded-lg flex-1 flex flex-col overflow-hidden">
      <div className={`p-4 flex items-center ${isExpanded ? 'justify-between' : 'justify-center flex-col gap-4'} shadow-md z-10 transition-all`}>
        <div onClick={!isExpanded ? toggleSidebar : undefined} className="flex items-center gap-2 text-gray-400 hover:text-white cursor-pointer transition">
          <Library size={24} />{isExpanded && <span className="font-bold">Your Library</span>}
        </div>
        <div className={`flex items-center ${isExpanded ? 'gap-2' : 'flex-col gap-4'}`}>
          <Plus size={20} className="text-gray-400 hover:text-white cursor-pointer" />
          {isExpanded && <ArrowRight size={20} className="text-gray-400 hover:text-white cursor-pointer" onClick={toggleSidebar} />}
        </div>
      </div>
      {isExpanded && (<div className="px-4 pb-2 flex gap-2"><span className="bg-[#2a2a2a] px-3 py-1 rounded-full text-sm text-white cursor-pointer hover:bg-[#3a3a3a]">Playlists</span><span className="bg-[#2a2a2a] px-3 py-1 rounded-full text-sm text-white cursor-pointer hover:bg-[#3a3a3a]">Artists</span></div>)}
      <div className={`flex-1 overflow-y-auto p-2 scrollbar-hide ${!isExpanded ? 'flex flex-col items-center' : ''}`}>
        {isExpanded && (<div className="flex justify-between items-center px-2 mb-2 text-sm text-gray-400"><Search size={16} className="cursor-pointer hover:text-white"/><span className="flex items-center gap-1 cursor-pointer hover:text-white">Recents <ListMusic size={16}/></span></div>)}
        <div onClick={onLikedSongsClick} className={`flex items-center gap-3 p-2 rounded-md hover:bg-[#1a1a1a] cursor-pointer group mb-1 ${!isExpanded ? 'justify-center' : ''}`} title="Liked Songs">
           <div className="w-12 h-12 min-w-12 bg-linear-to-br from-indigo-700 to-blue-300 rounded-md flex items-center justify-center"><Heart size={20} fill="white" className="text-white" /></div>
           {isExpanded && (<div className="overflow-hidden"><h3 className="text-white font-medium group-hover:text-green-500 transition truncate">Liked Songs</h3><p className="text-sm text-gray-400 truncate">Playlist • {likedSongsCount} songs</p></div>)}
        </div>
        {playlists && playlists.map((playlist) => (
          <div key={playlist.id} className={`flex items-center gap-3 p-2 rounded-md hover:bg-[#1a1a1a] cursor-pointer ${!isExpanded ? 'justify-center' : ''}`} title={playlist.name}>
            <img src={playlist.img} alt={playlist.name} className="w-12 h-12 min-w-12 rounded-md object-cover" />
            {isExpanded && (<div className="flex-1 min-w-0"><h3 className="text-white font-medium truncate">{playlist.name}</h3><p className="text-sm text-gray-400 truncate">Playlist • {playlist.owner}</p></div>)}
          </div>
        ))}
      </div>
    </div>
  </aside>
);

const HomeView = ({ quickPicks, radioData, albumsData, artistsData }) => (
  <div className="flex-1 bg-[#121212] rounded-lg overflow-y-auto relative scrollbar-hide">
    <div className="sticky top-0 bg-[#121212]/95 backdrop-blur-md z-20 px-6 py-4 flex gap-2">
      <span className="bg-white text-black px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer">All</span>
      <span className="bg-[#2a2a2a] text-white px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer hover:bg-[#3a3a3a] transition">Music</span>
      <span className="bg-[#2a2a2a] text-white px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer hover:bg-[#3a3a3a] transition">Podcasts</span>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 px-6 mt-2">
      {quickPicks && quickPicks.map((item) => (
        <div key={item.id} className="bg-[#2a2a2a] hover:bg-[#3f3f3f] transition-colors rounded-md flex items-center cursor-pointer group overflow-hidden h-16 sm:h-20">
          <div className="h-full w-16 sm:w-20 min-w-16 sm:min-w-20"><img src={item.img} alt={item.name} className="h-full w-full object-cover shadow-lg" /></div>
          <div className="flex items-center justify-between flex-1 px-4"><span className="font-bold text-white text-sm sm:text-base line-clamp-2">{item.name}</span><div className="w-10 h-10 bg-green-500 rounded-full items-center justify-center shadow-lg hidden group-hover:flex hover:scale-105 transition-transform"><Play fill="black" size={20} className="ml-1 text-black"/></div></div>
        </div>
      ))}
    </div>
    {/* RADIO */}
    <div className="mt-8 px-6">
      <div className="flex justify-between items-end mb-4"><h2 className="text-2xl font-bold text-white hover:underline cursor-pointer">Popular radio</h2><span className="text-sm text-[#b3b3b3] font-bold hover:underline cursor-pointer">Show all</span></div>
      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
        {radioData && radioData.map((radio) => (
          <div key={radio.id} className="min-w-60 w-60 p-4 rounded-lg hover:bg-[#181818] transition duration-300 cursor-pointer group">
            <div className={`relative mb-4 w-full aspect-square rounded-md overflow-hidden shadow-lg ${radio.color}`}>
              <span className="absolute top-2 left-2 text-[10px] tracking-widest font-black text-black/60 uppercase z-10">Radio</span>
              <img src={radio.img} alt={radio.title} className="absolute bottom-0 right-0 w-full h-full object-cover rounded-tl-md shadow-[0_8px_24px_rgba(0,0,0,0.5)]  group-hover:scale-105 transition-all duration-300" />
              <div className="absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20"><Play fill="black" size={24} className="ml-1 text-black" /></div>
            </div>
            <h3 className="font-bold text-white truncate mb-1">{radio.title}</h3><p className="text-sm text-[#a7a7a7] line-clamp-2 leading-tight">{radio.desc}</p>
          </div>
        ))}
      </div>
    </div>
    {/* ALBUMS */}
    <div className="mt-6 px-6">
      <div className="flex justify-between items-end mb-4"><h2 className="text-2xl font-bold text-white hover:underline cursor-pointer">Popular albums and singles</h2><span className="text-sm text-[#b3b3b3] font-bold hover:underline cursor-pointer">Show all</span></div>
      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
        {albumsData && albumsData.map((album) => (
          <div key={album.id} className="min-w-60 w-60 p-4 rounded-lg hover:bg-[#181818] transition duration-300 cursor-pointer group">
            <div className="relative mb-4 w-full aspect-square rounded-md overflow-hidden shadow-lg">
              <img src={album.img} alt={album.title} className="w-full h-full object-cover" />
              <div className="absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20"><Play fill="black" size={24} className="ml-1 text-black" /></div>
            </div>
            <h3 className="font-bold text-white truncate mb-1">{album.title}</h3><p className="text-sm text-[#a7a7a7] line-clamp-2 leading-tight">{album.desc}</p>
          </div>
        ))}
      </div>
    </div>
    {/* ARTISTS */}
    <div className="mt-6 px-6 pb-4">
      <div className="flex justify-between items-end mb-4"><h2 className="text-2xl font-bold text-white hover:underline cursor-pointer">Popular artists</h2><span className="text-sm text-[#b3b3b3] font-bold hover:underline cursor-pointer">Show all</span></div>
      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
        {artistsData && artistsData.map((artist) => (
          <div key={artist.id} className="min-w-60 w-60 p-4 rounded-lg hover:bg-[#181818] transition duration-300 cursor-pointer group">
            <div className="relative mb-4 w-full aspect-square rounded-full overflow-hidden shadow-lg">
              <img src={artist.img} alt={artist.name} className="w-full h-full object-cover" />
              <div className="absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20"><Play fill="black" size={24} className="ml-1 text-black" /></div>
            </div>
            <h3 className="font-bold text-white truncate mb-1 text-left">{artist.name}</h3><p className="text-sm text-[#a7a7a7]">{artist.role}</p>
          </div>
        ))}
      </div>
    </div>
    {/* FOOTER */}
    <div className="mt-12 px-8 pt-12 pb-20">
      <div className="flex flex-col md:flex-row justify-between gap-8 mb-12">
        <div className="flex flex-wrap gap-10 lg:gap-24">
          <div className="flex flex-col gap-2"><h3 className="text-white font-bold mb-1">Company</h3><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">About</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Jobs</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">For the Record</span></div>
          <div className="flex flex-col gap-2"><h3 className="text-white font-bold mb-1">Communities</h3><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">For Artists</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Developers</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Advertising</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Investors</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Vendors</span></div>
          <div className="flex flex-col gap-2"><h3 className="text-white font-bold mb-1">Useful links</h3><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Support</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Free Mobile App</span></div>
          <div className="flex flex-col gap-2"><h3 className="text-white font-bold mb-1">Spotify Plans</h3><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Premium Individual</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Premium Duo</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Premium Family</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Premium Student</span><span className="text-[#a7a7a7] hover:text-white hover:underline cursor-pointer text-sm">Spotify Free</span></div>
        </div>
        <div className="flex gap-4 self-start">
          <div className="w-10 h-10 bg-[#292929] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#727272] transition-colors"><Instagram size={20} className="text-white" /></div>
          <div className="w-10 h-10 bg-[#292929] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#727272] transition-colors"><Twitter size={20} className="text-white" /></div>
          <div className="w-10 h-10 bg-[#292929] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#727272] transition-colors"><Facebook size={20} className="text-white" /></div>
        </div>
      </div>
      <div className="border-t border-[#292929] mb-8"></div>
      <div className="flex flex-col md:flex-row justify-between items-start gap-4 text-sm text-[#a7a7a7]">
        <div className="flex flex-wrap gap-4"><span className="hover:text-white cursor-pointer">Legal</span><span className="hover:text-white cursor-pointer">Safety & Privacy Center</span><span className="hover:text-white cursor-pointer">Privacy Policy</span><span className="hover:text-white cursor-pointer">Cookies</span><span className="hover:text-white cursor-pointer">About Ads</span><span className="hover:text-white cursor-pointer">Accessibility</span></div>
        <div><span>© 2026 Spotify AB</span></div>
      </div>
    </div>
    <div className="h-32"></div>
  </div>
);

const LikedSongsView = ({ currentSong, isPlaying, onSongSelect, onTogglePlay, songs }) => (
  <div className="flex-1 bg-[#121212] rounded-lg overflow-y-auto relative scrollbar-hide">
    <div className="bg-linear-to-b from-purple-800 to-[#121212] p-6 pt-10 h-80 flex items-end gap-6">
       <div className="w-52 h-52 bg-linear-to-br from-indigo-700 to-purple-300 shadow-2xl shadow-black/50 flex items-center justify-center rounded-md transform transition hover:scale-105 cursor-pointer">
          <Heart size={80} fill="white" className="text-white drop-shadow-lg" />
       </div>
       <div className="flex flex-col gap-3">
          <span className="uppercase text-sm font-bold tracking-wider text-white">Playlist</span>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter">Liked Songs</h1>
          <div className="flex items-center gap-2 text-sm font-medium mt-2 text-white">
             <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-black text-xs font-bold">A</div>
             <span className="hover:underline cursor-pointer font-bold">Amsubscriptions</span>
             <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
             <span>{songs ? songs.length : 0} songs</span>
          </div>
       </div>
    </div>
    <div className="px-6 py-4 flex items-center justify-between">
       <div className="flex items-center gap-6">
          <button onClick={onTogglePlay} className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:scale-105 hover:bg-green-400 transition shadow-lg text-black">
             {isPlaying ? <Pause fill="black" size={28} /> : <Play fill="black" size={28} className="ml-1" />}
          </button>
          <Shuffle size={24} className="text-gray-400 hover:text-white cursor-pointer transition" />
          <ArrowDownCircle size={24} className="text-gray-400 hover:text-white cursor-pointer transition" />
       </div>
       <div className="flex items-center gap-4 text-sm text-gray-400"><span className="hover:text-white cursor-pointer">List</span><ListMusic size={20} className="hover:text-white cursor-pointer" /></div>
    </div>
    <div className="px-6">
       <div className="grid grid-cols-[16px_4fr_3fr_2fr_minmax(50px,1fr)] gap-4 border-b border-[#2a2a2a] pb-2 mb-4 text-sm text-gray-400 sticky top-0 bg-[#121212] z-10 font-medium pt-2">
          <span className="text-center">#</span><span>Title</span><span>Album</span><span>Date added</span><span className="flex justify-end"><Clock size={16}/></span>
       </div>
       {songs && songs.map((song, index) => {
         const isCurrent = currentSong && currentSong.id === song.id;
         return (
          <div key={song.id} onClick={() => onSongSelect(song)} className={`grid grid-cols-[16px_4fr_3fr_2fr_minmax(50px,1fr)] gap-4 items-center p-2 rounded-md group cursor-pointer transition text-gray-400 hover:text-white ${isCurrent ? 'bg-[#2a2a2a] text-green-500' : 'hover:bg-[#2a2a2a]'}`}>
             <span className={`text-center group-hover:hidden ${isCurrent ? 'text-green-500' : 'text-gray-400'}`}>{isCurrent && isPlaying ? <div className="animate-bounce text-green-500">lI</div> : index + 1}</span>
             <span className="hidden group-hover:block text-center text-white">{isCurrent && isPlaying ? <Pause size={12} fill="white"/> : <Play size={12} fill="white"/>}</span>
             <div className="flex items-center gap-3"><img src={song.img} alt={song.title} className="w-10 h-10 rounded-sm" /><div className="flex flex-col"><span className={`font-medium hover:underline ${isCurrent ? 'text-green-500' : 'text-white'}`}>{song.title}</span><span className="text-sm text-gray-400 group-hover:text-white transition hover:underline">{song.artist}</span></div></div>
             <span className="transition hover:underline truncate text-sm">{song.album}</span>
             <span className="truncate text-sm">{song.dateAdded}</span>
             <div className="flex items-center justify-end gap-4"><Heart size={16} className="opacity-0 group-hover:opacity-100 text-green-500 transition cursor-pointer" /><span className="text-sm mr-2 font-mono">{song.duration}</span><MoreHorizontal size={16} className="opacity-0 group-hover:opacity-100 hover:text-white cursor-pointer" /></div>
          </div>
         )
       })}
       <div className="h-32"></div>
    </div>
  </div>
);

const Player = ({ currentSong, isPlaying, onTogglePlay, onNext, onPrev, currentTime, duration }) => {
  if (!currentSong) return null;
  const progressPercent = duration ? (currentTime / duration) * 100 : 0;
  return (
    <footer className="h-24 bg-black border-t border-[#282828] flex items-center justify-between px-4 fixed bottom-0 w-full z-50">
       <div className="flex items-center gap-4 w-[30%]">
          <img src={currentSong.img} alt="Cover" className="h-14 w-14 rounded-md" />
          <div className="flex flex-col justify-center"><span className="text-sm font-medium hover:underline cursor-pointer text-white">{currentSong.title}</span><span className="text-xs text-gray-400 hover:underline cursor-pointer hover:text-white">{currentSong.artist}</span></div>
          <Heart size={16} className="text-green-500 ml-2 cursor-pointer hover:scale-110" fill="currentColor"/>
       </div>
       <div className="flex flex-col items-center w-[40%] gap-2">
          <div className="flex items-center gap-6">
             <Shuffle size={16} className="text-green-500 cursor-pointer hover:text-green-400" />
             <SkipBack onClick={onPrev} size={20} className="text-gray-300 cursor-pointer hover:text-white" fill="currentColor" />
             <div onClick={onTogglePlay} className="w-8 h-8 bg-white rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition">{isPlaying ? <Pause size={16} fill="black" className="text-black" /> : <Play size={16} fill="black" className="text-black ml-0.5" />}</div>
             <SkipForward onClick={onNext} size={20} className="text-gray-300 cursor-pointer hover:text-white" fill="currentColor" />
             <Repeat size={16} className="text-gray-400 cursor-pointer hover:text-white" />
          </div>
          <div className="flex items-center gap-2 w-full max-w-md text-xs font-medium text-gray-400">
             <span>{formatTime(currentTime)}</span>
             <div className="flex-1 h-1 bg-[#4d4d4d] rounded-full overflow-hidden cursor-pointer group">
                <div className="h-full bg-white group-hover:bg-green-500 relative" style={{ width: `${progressPercent}%` }}><div className="absolute right-0 top-1/2 -mt-1.5 h-3 w-3 bg-white rounded-full shadow hidden group-hover:block"></div></div>
             </div>
             <span>{formatTime(duration)}</span>
          </div>
       </div>
       <div className="flex items-center justify-end gap-3 w-[30%] text-gray-400">
          <Mic size={16} className="cursor-pointer hover:text-white" /><ListMusic size={16} className="cursor-pointer hover:text-white" /><MonitorSpeaker size={16} className="cursor-pointer hover:text-white" />
          <div className="flex items-center gap-2 w-24 group"><Volume2 size={16} className="cursor-pointer hover:text-white" /><div className="flex-1 h-1 bg-[#4d4d4d] rounded-full overflow-hidden cursor-pointer"><div className="w-2/3 h-full bg-white group-hover:bg-green-500"></div></div></div>
          <Maximize2 size={16} className="cursor-pointer hover:text-white" />
       </div>
    </footer>
  );
};

// ==========================================
// 4. MAIN APP CONTROLLER
// ==========================================

const App = () => {
  const [currentView, setCurrentView] = useState('landing'); // 'landing' | 'login' | 'home' | 'liked'
  const [currentSong, setCurrentSong] = useState(null); 
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Audio State
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  
  // Data States
  const [quickPicks, setQuickPicks] = useState([]);
  const [radioData, setRadioData] = useState([]);
  const [albumsData, setAlbumsData] = useState([]);
  const [artistsData, setArtistsData] = useState([]);
  const [songsData, setSongsData] = useState([]);
  const [playlistsData, setPlaylistsData] = useState([]);

  const audioRef = useRef(new Audio());

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [qpRes, radRes, albRes, artRes, songRes, playRes] = await Promise.all([
          fetch('http://localhost:3000/quickPicks'),
          fetch('http://localhost:3000/radio'),
          fetch('http://localhost:3000/albums'),
          fetch('http://localhost:3000/artists'),
          fetch('http://localhost:3000/songs'),
          fetch('http://localhost:3000/playlists')
        ]);

        if (qpRes.ok) setQuickPicks(await qpRes.json());
        if (radRes.ok) setRadioData(await radRes.json());
        if (albRes.ok) setAlbumsData(await albRes.json());
        if (artRes.ok) setArtistsData(await artRes.json());
        
        const songs = await songRes.json();
        if (songRes.ok) {
            setSongsData(songs);
            if (songs.length > 0) setCurrentSong(songs[0]);
        }
        
        if (playRes.ok) setPlaylistsData(await playRes.json());

      } catch (error) {
        console.error("Failed to fetch data from JSON Server:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
    };
  }, []);

  useEffect(() => {
    if (currentSong && currentSong.src) {
        if (audioRef.current.src !== window.location.origin + currentSong.src) {
             audioRef.current.src = currentSong.src;
        }
        if (isPlaying) {
            audioRef.current.play().catch(e => console.error("Playback error:", e));
        } else {
            audioRef.current.pause();
        }
    }
  }, [currentSong, isPlaying]);

  const handleSongSelect = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    if (!songsData.length) return;
    const currentIndex = songsData.findIndex(s => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % songsData.length;
    setCurrentSong(songsData[nextIndex]);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (!songsData.length) return;
    const currentIndex = songsData.findIndex(s => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + songsData.length) % songsData.length;
    setCurrentSong(songsData[prevIndex]);
    setIsPlaying(true);
  };
  
  const toggleSidebar = () => setIsSidebarExpanded(!isSidebarExpanded);

  // VIEW ROUTING LOGIC
  if (currentView === 'landing') {
    return (
      <>
        <HideScrollStyles />
        <LandingView onNavigateLogin={() => setCurrentView('login')} />
      </>
    );
  }

  if (currentView === 'login') {
    return (
      <>
        <HideScrollStyles />
        <LoginView onLoginSuccess={() => setCurrentView('home')} />
      </>
    );
  }

  // MAIN APP VIEW (Home & Liked Songs)
  return (
    <div className="bg-black h-screen text-gray-300 font-sans flex flex-col overflow-hidden">
      <HideScrollStyles />
      <PlayerNavbar onHomeClick={() => setCurrentView('home')} onLogout={() => setCurrentView('landing')} />
      <div className="flex flex-1 overflow-hidden p-2 gap-2">
        <Sidebar 
          playlists={playlistsData} 
          onLikedSongsClick={() => setCurrentView('liked')} 
          isExpanded={isSidebarExpanded}
          toggleSidebar={toggleSidebar}
          likedSongsCount={songsData.length}
        />
        
        {currentView === 'home' ? (
          <HomeView 
            quickPicks={quickPicks} 
            radioData={radioData} 
            albumsData={albumsData} 
            artistsData={artistsData}
          />
        ) : (
          <LikedSongsView 
            currentSong={currentSong}
            isPlaying={isPlaying}
            onSongSelect={handleSongSelect}
            onTogglePlay={togglePlay}
            songs={songsData}
          />
        )}
      </div>
      <Player 
        currentSong={currentSong} 
        isPlaying={isPlaying} 
        onTogglePlay={togglePlay} 
        onNext={handleNext}
        onPrev={handlePrev}
        currentTime={currentTime}
        duration={duration}
      />
    </div>
  );
};

export default App;