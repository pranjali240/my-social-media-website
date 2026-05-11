const express = require("express");

const {
  createPost,
  getAllPosts,
  likePost,
} = require("../controllers/postController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Get All Posts
router.get("/", authMiddleware, getAllPosts);

// Create Post
router.post("/create", authMiddleware, createPost);

// Like / Unlike Post
router.put("/:id/like", authMiddleware, likePost);

module.exports = router;
