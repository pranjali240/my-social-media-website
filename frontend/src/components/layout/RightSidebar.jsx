// src/components/layout/RightSidebar.jsx

import { TrendingUp } from "lucide-react";

const suggestedUsers = [
  {
    id: 1,
    name: "Priya Sharma",
    username: "@priya",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
  },

  {
    id: 2,
    name: "Rahul Singh",
    username: "@rahul",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400",
  },

  {
    id: 3,
    name: "Sneha Patel",
    username: "@sneha",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400",
  },
];

const trends = ["#mern", "#react", "#javascript", "#webdevelopment", "#coding"];

const RightSidebar = () => {
  return (
    <aside className="sticky top-0 hidden h-screen w-[320px] flex-col gap-6 overflow-y-auto border-l border-white/10 bg-[#111111] p-6 xl:flex">
      {/* Profile Card */}
      <div className="rounded-3xl border border-white/10 bg-[#171717] p-4">
        <div className="flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400"
            alt="profile"
            className="h-14 w-14 rounded-full object-cover"
          />

          <div>
            <h2 className="font-semibold text-white">Aman Verma</h2>

            <p className="text-sm text-gray-400">@aman</p>
          </div>
        </div>
      </div>

      {/* Suggested Users */}
      <div className="rounded-3xl border border-white/10 bg-[#171717] p-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Suggested Users</h2>

          <button className="text-sm text-blue-500 hover:text-blue-400">
            See all
          </button>
        </div>

        <div className="space-y-4">
          {suggestedUsers.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={user.image}
                  alt={user.name}
                  className="h-12 w-12 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-medium text-white">{user.name}</h3>

                  <p className="text-sm text-gray-400">{user.username}</p>
                </div>
              </div>

              <button className="text-sm font-semibold text-blue-500 hover:text-blue-400">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Trending */}
      <div className="rounded-3xl border border-white/10 bg-[#171717] p-5">
        <div className="mb-5 flex items-center gap-2">
          <TrendingUp className="text-white" size={22} />

          <h2 className="text-lg font-semibold text-white">Trending</h2>
        </div>

        <div className="space-y-3">
          {trends.map((trend, index) => (
            <button
              key={index}
              className="flex w-full items-center justify-between rounded-2xl bg-white/5 px-4 py-3 text-left transition hover:bg-white/10"
            >
              <span className="font-medium text-white">{trend}</span>

              <span className="text-sm text-gray-400">Trending</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default RightSidebar;
