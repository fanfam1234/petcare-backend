const CommunityPost = require("../models/CommunityPost");

// ✅ Get all posts
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await CommunityPost.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
};

// ✅ Get posts by a specific user
exports.getPostsByUser = async (req, res) => {
  try {
    const posts = await CommunityPost.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user posts" });
  }
};

// ✅ Create a new post
exports.createPost = async (req, res) => {
  try {
    const { content, userId, author } = req.body;
    if (!content || !userId) return res.status(400).json({ error: "Content and userId required" });

    const newPost = new CommunityPost({ content, userId, author });
    await newPost.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ✅ Like a post
exports.likePost = async (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: "userId required" });

  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    if (!post.likes.includes(userId)) {
      post.likes.push(userId);
      post.dislikes = post.dislikes.filter(id => id !== userId);
    } else {
      post.likes = post.likes.filter(id => id !== userId); // toggle
    }

    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: "Failed to like post" });
  }
};

// ✅ Dislike a post
exports.dislikePost = async (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ error: "userId required" });

  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    if (!post.dislikes.includes(userId)) {
      post.dislikes.push(userId);
      post.likes = post.likes.filter(id => id !== userId);
    } else {
      post.dislikes = post.dislikes.filter(id => id !== userId); // toggle
    }

    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: "Failed to dislike post" });
  }
};

// ✅ Add a comment
exports.addComment = async (req, res) => {
  const { userId, author, text } = req.body;
  if (!userId || !text) return res.status(400).json({ error: "userId and text required" });

  try {
    const post = await CommunityPost.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    post.comments.push({ userId, author, text });
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: "Failed to add comment" });
  }
};