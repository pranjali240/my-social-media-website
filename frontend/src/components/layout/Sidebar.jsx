// src/components/layout/Sidebar.jsx

import {
  House,
  Compass,
  Bell,
  MessageCircle,
  Bookmark,
  Settings,
  Users,
  PlusSquare,
} from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="hidden lg:flex sticky top-0 h-screen w-[260px] flex-col justify-between border-r border-white/10 bg-[#111111] p-6">
      {/* Top */}
      <div>
        {/* Logo */}
        <h1 className="mb-10 text-3xl font-bold tracking-tight text-white">
          Connectify
        </h1>

        {/* Navigation */}
        <nav className="space-y-2">
          <button className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-white transition hover:bg-white/5">
            <House size={22} />
            <span className="font-medium">Home</span>
          </button>

          <button className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white">
            <Compass size={22} />
            <span className="font-medium">Explore</span>
          </button>

          <button className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white">
            <MessageCircle size={22} />
            <span className="font-medium">Messages</span>
          </button>

          <button className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white">
            <Bell size={22} />
            <span className="font-medium">Notifications</span>
          </button>

          <button className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white">
            <Bookmark size={22} />
            <span className="font-medium">Saved</span>
          </button>

          <button className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white">
            <Users size={22} />
            <span className="font-medium">Communities</span>
          </button>

          <button className="mt-4 flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-500 px-4 py-3 font-semibold text-white transition hover:bg-blue-600">
            <PlusSquare size={20} />
            Create Post
          </button>
        </nav>
      </div>

      {/* Bottom Profile */}
      <div className="space-y-4">
        <button className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white">
          <Settings size={22} />
          <span className="font-medium">Settings</span>
        </button>

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400"
            alt="profile"
            className="h-12 w-12 rounded-full object-cover"
          />

          <div>
            <h2 className="font-semibold text-white">Aman Verma</h2>

            <p className="text-sm text-gray-400">@aman</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
