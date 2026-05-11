import PostCard from "../components/post/PostCard";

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
    name: "Aman Verma",
    username: "@aman",
    profile:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200",
    caption: "Frontend first approach 🔥",
    likes: 521,
    comments: 44,
    time: "5h ago",
  },
];

const Profile = () => {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Cover */}
      <div className="h-[220px] w-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

      {/* Profile Info */}
      <div className="mx-auto max-w-5xl px-4">
        <div className="-mt-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          {/* Left */}
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400"
              alt="profile"
              className="h-32 w-32 rounded-full border-4 border-[#0f0f0f] object-cover"
            />

            <div>
              <h1 className="text-3xl font-bold">Aman Verma</h1>

              <p className="text-gray-400">@aman</p>

              <p className="mt-3 max-w-xl text-gray-300">
                MERN Stack Developer 🚀 | Building cool social experiences with
                React & Node.js
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button className="rounded-2xl bg-blue-500 px-6 py-3 font-semibold transition hover:bg-blue-600">
              Follow
            </button>

            <button className="rounded-2xl border border-white/10 bg-[#171717] px-6 py-3 font-semibold transition hover:bg-white/5">
              Message
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="rounded-2xl border border-white/10 bg-[#171717] p-5 text-center">
            <h2 className="text-2xl font-bold">24</h2>

            <p className="text-sm text-gray-400">Posts</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#171717] p-5 text-center">
            <h2 className="text-2xl font-bold">12.5K</h2>

            <p className="text-sm text-gray-400">Followers</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#171717] p-5 text-center">
            <h2 className="text-2xl font-bold">532</h2>

            <p className="text-sm text-gray-400">Following</p>
          </div>
        </div>

        {/* User Posts */}
        <div className="mt-10 flex flex-col gap-8 pb-20">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
