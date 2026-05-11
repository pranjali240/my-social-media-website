// src/components/feed/StoriesSection.jsx

const stories = [
  {
    id: 1,
    name: "Aman",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
  },

  {
    id: 2,
    name: "Priya",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
  },

  {
    id: 3,
    name: "Rahul",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400",
  },

  {
    id: 4,
    name: "Sneha",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400",
  },

  {
    id: 5,
    name: "Karan",
    image:
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=400",
  },

  {
    id: 6,
    name: "Anjali",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
  },
];

const StoriesSection = () => {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#171717] p-4">
      {/* Title */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Stories</h2>

        <button className="text-sm text-blue-500 hover:text-blue-400">
          Watch all
        </button>
      </div>

      {/* Stories */}
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {stories.map((story) => (
          <div
            key={story.id}
            className="flex min-w-[72px] flex-col items-center"
          >
            {/* Ring */}
            <div className="rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[3px]">
              <img
                src={story.image}
                alt={story.name}
                className="h-16 w-16 rounded-full border-2 border-[#171717] object-cover"
              />
            </div>

            {/* Name */}
            <p className="mt-2 truncate text-xs text-gray-300">{story.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoriesSection;
