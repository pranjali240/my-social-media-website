// src/components/post/PostCard.jsx

import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";

import API from "../../api/axios";

const PostCard = ({ post }) => {
  const [likesCount, setLikesCount] = useState(post.likes.length);

  const [liked, setLiked] = useState(false);

  const [commentText, setCommentText] = useState("");

  const [comments, setComments] = useState(post.comments || []);

  const handleLike = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await API.put(
        `/posts/${post._id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setLikesCount(data.likes);

      setLiked(!liked);
    } catch (error) {
      console.log(error);
    }
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;

    try {
      const token = localStorage.getItem("token");

      const { data } = await API.post(
        `/comments/${post._id}`,
        {
          text: commentText,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // Add new comment instantly
      setComments([...comments, data.comment]);

      // Clear input
      setCommentText("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#171717]">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={post.user.profile}
            alt={post.user.name}
            className="h-11 w-11 rounded-full object-cover"
          />

          <div>
            <h2 className="font-semibold text-white">{post.user.name}</h2>

            <p className="text-sm text-gray-400">
              {post.user.username} • {post.time}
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
              onClick={handleLike}
              className="flex items-center gap-2 text-gray-400 transition hover:text-red-500"
            >
              <Heart
                size={22}
                fill={liked ? "red" : "transparent"}
                className={liked ? "text-red-500" : ""}
              />

              <span>{likesCount}</span>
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

        <div className="mt-4 space-y-4">
          {/* Existing Comments */}
          <div className="space-y-3">
            {comments.map((comment) => (
              <div key={comment._id} className="rounded-2xl bg-[#111111] p-3">
                <p className="text-sm font-semibold text-white">
                  {comment.user?.name}
                </p>

                <p className="mt-1 text-sm text-gray-300">{comment.text}</p>
              </div>
            ))}
          </div>

          {/* Add Comment */}
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 rounded-2xl border border-white/10 bg-[#111111] px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
            />

            <button
              onClick={handleComment}
              className="rounded-2xl bg-blue-500 px-5 py-3 font-medium text-white transition hover:bg-blue-600"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
