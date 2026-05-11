// src/components/layout/MobileBottomNav.jsx

import { House, Search, PlusSquare, Bell, User } from "lucide-react";

const MobileBottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around border-t border-white/10 bg-[#111111]/95 px-2 py-3 backdrop-blur-lg lg:hidden">
      {/* Home */}
      <button className="flex flex-col items-center gap-1 text-white">
        <House size={24} />

        <span className="text-[11px]">Home</span>
      </button>

      {/* Search */}
      <button className="flex flex-col items-center gap-1 text-gray-400 transition hover:text-white">
        <Search size={24} />

        <span className="text-[11px]">Search</span>
      </button>

      {/* Create */}
      <button className="flex -translate-y-5 flex-col items-center justify-center rounded-full bg-blue-500 p-4 shadow-lg shadow-blue-500/30 transition hover:bg-blue-600">
        <PlusSquare size={26} className="text-white" />
      </button>

      {/* Notifications */}
      <button className="flex flex-col items-center gap-1 text-gray-400 transition hover:text-white">
        <Bell size={24} />

        <span className="text-[11px]">Alerts</span>
      </button>

      {/* Profile */}
      <button className="flex flex-col items-center gap-1 text-gray-400 transition hover:text-white">
        <User size={24} />

        <span className="text-[11px]">Profile</span>
      </button>
    </div>
  );
};

export default MobileBottomNav;
