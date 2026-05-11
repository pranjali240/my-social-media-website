import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import PostCard from "../components/post/PostCard";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import { useState } from "react";
import CreatePostModal from "../components/post/CreatePostModal";
import StoriesSection from "../components/layout/StoriesSection";
import RightSidebar from "../components/layout/RightSidebar";

const posts = [
  {
    id: 1,
    name: "Aman Verma",
    username: "@aman",
    profile:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200",
    caption: "Late night coding with coffee ☕",
    likes: 234,
    comments: 18,
    time: "2h ago",
  },

  {
    id: 2,
    name: "Priya Sharma",
    username: "@priya",
    profile:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200",
    caption: "Building my first MERN social app 🚀",
    likes: 521,
    comments: 44,
    time: "5h ago",
  },
];

const Feed = () => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      {/* Mobile Navbar */}
      <div className="lg:hidden">
        <Navbar />
      </div>

      {/* Main Layout */}
      <div className="mx-auto flex max-w-7xl">
        {/* Sidebar */}
        <Sidebar />

        {/* Feed Content */}
        <div className="flex-1">
          {/* Desktop Navbar */}
          <div className="hidden lg:block">
            <Navbar />
          </div>

          {/* Feed */}
          <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-8 pb-28">
            <StoriesSection />

            <button
              onClick={() => setOpenModal(true)}
              className="rounded-2xl bg-blue-500 px-6 py-3 font-semibold text-white hover:bg-blue-600"
            >
              Create Post
            </button>

            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <RightSidebar />
      </div>
      <MobileBottomNav />
      <CreatePostModal open={openModal} setOpen={setOpenModal} />
    </div>
  );
};

export default Feed;
