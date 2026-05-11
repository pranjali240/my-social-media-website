const Comment = require("../models/Comment");

const Post = require("../models/Post");

// ==========================================
// Add Comment
// ==========================================
const addComment = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Comment text required",
      });
    }

    const post = await Post.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    // Create Comment
    const comment = await Comment.create({
      user: req.user._id,
      post: post._id,
      text,
    });

    // Add comment to post
    post.comments.push(comment._id);

    await post.save();

    // Populate user
    await comment.populate("user", "name username profilePic");

    res.status(201).json({
      success: true,
      message: "Comment added",
      comment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addComment,
};
