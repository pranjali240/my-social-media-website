// src/components/post/CreatePostModal.jsx

import { X, ImageIcon, Smile, MapPin } from "lucide-react";
import { useState } from "react";
import API from "../../api/axios";

const CreatePostModal = ({ open, setOpen, fetchPosts }) => {
  const [caption, setCaption] = useState("");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Image Preview
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleCreatePost = async () => {
    if (!caption.trim()) return;
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await API.post(
        "/posts/create",
        {
          caption,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      // Refresh Feed
      fetchPosts();

      // Reset
      setCaption("");

      // Close Modal
      setOpen(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Close Modal
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
      {/* Modal */}
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#171717] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 className="text-xl font-semibold text-white">Create Post</h2>

          <button
            onClick={() => setOpen(false)}
            className="text-gray-400 transition hover:text-white"
          >
            <X size={26} />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 p-6">
          {/* User */}
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400"
              alt="profile"
              className="h-12 w-12 rounded-full object-cover"
            />

            <div>
              <h3 className="font-semibold text-white">Aman Verma</h3>

              <p className="text-sm text-gray-400">@aman</p>
            </div>
          </div>

          {/* Textarea */}
          <textarea
            rows={5}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full resize-none rounded-2xl border border-white/10 bg-[#111111] p-4 text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
          />

          {/* Preview */}
          {preview && (
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src={preview}
                alt="preview"
                className="max-h-[400px] w-full object-cover"
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#111111] p-4">
            <div className="flex items-center gap-4">
              {/* Upload */}
              <label className="cursor-pointer text-gray-400 transition hover:text-white">
                <ImageIcon size={22} />

                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImage}
                />
              </label>

              <button className="text-gray-400 transition hover:text-white">
                <Smile size={22} />
              </button>

              <button className="text-gray-400 transition hover:text-white">
                <MapPin size={22} />
              </button>
            </div>

            {/* Character Count */}
            <p className="text-sm text-gray-500">{caption.length}/300</p>
          </div>

          {/* Submit */}
          <button
            onClick={handleCreatePost}
            disabled={loading}
            className="rounded-2xl bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? "Posting..." : "Post"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatePostModal;
