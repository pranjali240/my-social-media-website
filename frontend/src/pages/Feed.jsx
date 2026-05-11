import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import PostCard from "../components/post/PostCard";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import { useState, useEffect } from "react";
import CreatePostModal from "../components/post/CreatePostModal";
import StoriesSection from "../components/layout/StoriesSection";
import RightSidebar from "../components/layout/RightSidebar";

import API from "../api/axios";

const Feed = () => {
  const [openModal, setOpenModal] = useState(false);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.get("/posts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPosts(data.posts);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0f0f0f] text-white">
        Loading posts...
      </div>
    );
  }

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
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <RightSidebar />
      </div>
      <MobileBottomNav />
      <CreatePostModal
        open={openModal}
        setOpen={setOpenModal}
        fetchPosts={fetchPosts}
      />
    </div>
  );
};

export default Feed;
