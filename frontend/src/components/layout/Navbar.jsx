// src/components/layout/Navbar.jsx

import { useState } from "react";
import {
  House,
  Search,
  Bell,
  MessageCircle,
  Menu,
  X,
  PlusSquare,
} from "lucide-react";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#111111]/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Connectify
        </h1>

        {/* Desktop Search */}
        <div className="hidden md:flex items-center gap-3 rounded-full bg-white/5 px-4 py-2 w-[320px]">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-5">
          <button className="text-gray-300 transition hover:text-white">
            <House />
          </button>

          <button className="text-gray-300 transition hover:text-white">
            <PlusSquare />
          </button>

          <button className="text-gray-300 transition hover:text-white">
            <MessageCircle />
          </button>

          <button className="text-gray-300 transition hover:text-white">
            <Bell />
          </button>

          {/* Profile */}
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400"
            alt="profile"
            className="h-10 w-10 cursor-pointer rounded-full object-cover border border-white/10"
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="text-white md:hidden"
        >
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="border-t border-white/10 bg-[#111111] md:hidden">
          {/* Mobile Search */}
          <div className="px-4 py-4">
            <div className="flex items-center gap-3 rounded-full bg-white/5 px-4 py-3">
              <Search size={18} className="text-gray-400" />

              <input
                type="text"
                placeholder="Search"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Mobile Links */}
          <div className="flex flex-col px-4 pb-4">
            <button className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white">
              <House size={20} />
              Home
            </button>

            <button className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white">
              <PlusSquare size={20} />
              Create Post
            </button>

            <button className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white">
              <MessageCircle size={20} />
              Messages
            </button>

            <button className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white">
              <Bell size={20} />
              Notifications
            </button>

            {/* Profile */}
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400"
                alt="profile"
                className="h-11 w-11 rounded-full object-cover"
              />

              <div>
                <h2 className="font-medium text-white">Aman Verma</h2>

                <p className="text-sm text-gray-400">@aman</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
