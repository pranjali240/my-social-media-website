// src/components/post/PostCard.jsx

import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";

const PostCard = ({ post }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#171717]">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={post.profile}
            alt={post.name}
            className="h-11 w-11 rounded-full object-cover"
          />

          <div>
            <h2 className="font-semibold text-white">{post.name}</h2>

            <p className="text-sm text-gray-400">
              {post.username} • {post.time}
            </p>
          </div>
        </div>

        <button className="text-gray-400 hover:text-white">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Post Image */}
      <div className="h-[450px] w-full">
        <img
          src={post.image}
          alt="post"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="space-y-4 p-4">
        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <button
              onClick={() => setLiked(!liked)}
              className="transition hover:scale-110"
            >
              <Heart
                size={24}
                className={liked ? "fill-red-500 text-red-500" : "text-white"}
              />
            </button>

            <button className="transition hover:scale-110">
              <MessageCircle size={24} className="text-white" />
            </button>

            <button className="transition hover:scale-110">
              <Send size={24} className="text-white" />
            </button>
          </div>

          <button className="transition hover:scale-110">
            <Bookmark size={24} className="text-white" />
          </button>
        </div>

        {/* Likes */}
        <p className="text-sm font-semibold text-white">
          {liked ? post.likes + 1 : post.likes} likes
        </p>

        {/* Caption */}
        <p className="text-sm leading-relaxed text-gray-300">
          <span className="mr-2 font-semibold text-white">{post.username}</span>

          {post.caption}
        </p>

        {/* Comments */}
        <button className="text-sm text-gray-500 hover:text-gray-300">
          View all {post.comments} comments
        </button>

        {/* Comment Input */}
        <div className="flex items-center gap-3 border-t border-white/10 pt-4">
          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />

          <button className="text-sm font-semibold text-blue-500 hover:text-blue-400">
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
