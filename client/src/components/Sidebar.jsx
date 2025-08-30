import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext'; // Adjust path
import { assets } from '../assets/assets';
import moment from 'moment';

const Sidebar = ({isMenuOpen, setIsMenuOpen}) => {
  const { chats, setSelectedChat, theme, user, navigate, setTheme } = useAppContext();
  const [search, setSearch] = useState('');

  const maxChatsToShow = 8; // Limit number of recent chats displayed

  const filteredChats = chats
    .filter(chat =>
      chat.messages[0]
        ? chat.messages[0]?.content.toLowerCase().includes(search.toLowerCase())
        : chat.name.toLowerCase().includes(search.toLowerCase())
    )
    .slice(0, maxChatsToShow); // Only show top N chats

  return (
    <div className={`flex flex-col h-screen min-w-48 p-2 dark:bg-gradient-to-b from-[#242124]/30 to-[#000000]/30 border-r border-[#80609F]/30 backdrop-blur-3xl transition-all duration-500 max-md:absolute left-0 z-1 ${!isMenuOpen && 'max-md:-translate-x-full'}`}>
      {/* Logo */}
      <img
        src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark}
        alt=""
        className="w-full max-w-28 mx-auto mb-3"
      />

      {/* New Chat Button */}
      <button className="flex justify-center items-center w-full py-1 text-white bg-gradient-to-r from-[#A456F7] to-[#3D81F6] text-xs rounded-md cursor-pointer mb-3">
        <span className="mr-1 text-base">+</span> New Chat
      </button>

      {/* Search Conversations */}
      <div className="flex items-center gap-2 p-1.5 border border-gray-400 dark:border-white/20 rounded-md mb-3">
        <img src={assets.search_icon} className="w-3 not-dark:invert" alt="" />
        <input
          onChange={e => setSearch(e.target.value)}
          value={search}
          type="text"
          placeholder="Search conversations"
          className="text-xs placeholder:text-gray-400 outline-none w-full"
        />
      </div>

      {/* Recent Chats - limited to maxChatsToShow */}
      {filteredChats.length > 0 && <p className="text-xs mb-1">Recent Chats</p>}
      <div className="flex-1 overflow-y-auto text-xs space-y-1 mb-6">
        {filteredChats.map(chat => (
          <div onClick={()=> {navigate('/'); setSelectedChat(chat); setIsMenuOpen(false)}}
            key={chat._id}
            className="p-1 px-2 dark:bg-[#57317C]/10 border border-gray-300 dark:border-[#80609F]/15 rounded-md cursor-pointer flex justify-between group">
            <div className="w-full">
              <p className="truncate w-full">
                {chat.messages.length > 0
                  ? chat.messages[0].content.slice(0, 24)
                  : chat.name}
              </p>
              <p className="text-gray-500 dark:text-[#B1A6C0]">
                {moment(chat.updatedAt).fromNow()}
              </p>
            </div>
            <img
              src={assets.bin_icon}
              className="hidden group-hover:block w-3 cursor-pointer not-dark:invert"
              alt=""
            />
          </div>
        ))}
      </div>

      {/* Spacer for separation */}
      <div className="h-4" />

      {/* Bottom actions - grouped and compact */}
      <div className="flex flex-col gap-1">
        <div
          onClick={() => { navigate('/community'); setIsMenuOpen(false); }}
          className="flex items-center gap-2 p-1.5 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all"
        >
          <img src={assets.gallery_icon} className="w-3 not-dark:invert" alt="" />
          <p className="text-xs">Community Images</p>
        </div>

        <div
          onClick={() => {navigate('/credits'); setIsMenuOpen(false);}}
          className="flex items-center gap-2 p-1.5 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all"
        >
          <img src={assets.diamond_icon} className="w-3 dark:invert" alt="" />
          <div className="flex flex-col text-xs">
            <p>Credits: {user?.credits}</p>
            <p className="text-gray-400">Purchase credits to use quickgpt</p>
          </div>
        </div>

        {/* Dark Mode Toggle */}
        <div className="flex items-center justify-between gap-2 p-1.5 border border-gray-300 dark:border-white/15 rounded-md">
          <div className="flex items-center gap-2">
            <img src={assets.theme_icon} className="w-4 not-dark:invert" alt="" />
            <p className="text-sm">Dark Mode</p>
          </div>

          <label className="relative inline-flex cursor-pointer">
            <input
              onChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              type="checkbox"
              className="sr-only peer"
              checked={theme === 'dark'}
            />
            <div className="w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600 transition-all"></div>
            <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4"></span>
          </label>
        </div>

        {/* User Account */}

        <div
          className="flex items-center gap-3 p-1.5 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer group"
        >
          <img src={assets.user_icon} className="w-7 rounded-full" alt="" />
          <p className='flex-1 text-sm dark:text-primary truncate '>{user ? user.name : 'Login your account'}</p>
          {user && <img src={assets.logout_icon} className='h-5 cursor-pointer hidden not-dark:invert group-hover:block'/>}
        </div>

      </div>

      <img onClick={()=> setIsMenuOpen(false)}src={assets.close_icon} className='absolute top-3 right-3 w-5 h-5 cursor-pointer md:hidden not-dark:invert' alt="" />


    </div>
  );
};

export default Sidebar;
