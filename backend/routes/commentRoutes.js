const express = require("express");

const { addComment } = require("../controllers/commentController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Add Comment
router.post("/:postId", authMiddleware, addComment);

module.exports = router;
