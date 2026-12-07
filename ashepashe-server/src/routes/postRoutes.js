const express = require("express");
const router = express.Router();

// GET /api/posts - Get all posts
router.get("/", async (req, res) => {
  try {
    const posts = await req.db.collection("posts").find().toArray();
    res.json({ success: true, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching posts" });
  }
});

// POST /api/posts - Create new post
router.post("/", async (req, res) => {
  try {
    const { content } = req.body;
    const post = {
      content,
      createdAt: new Date(),
    };

    const result = await req.db.collection("posts").insertOne(post);

    res.json({
      success: true,
      message: "Post created",
      data: { ...post, _id: result.insertedId },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error creating post" });
  }
});

module.exports = router;
