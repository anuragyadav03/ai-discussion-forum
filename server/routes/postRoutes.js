const express = require("express");
const router = express.Router();
const { createPost, getAllPosts } = require("../controllers/postController");

// Define the endpoints
router.post("/", createPost);
router.get("/", getAllPosts);

module.exports = router;
