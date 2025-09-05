import Post from "../models/postModels.js";

// Create Post
export const createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const post = await Post.create({ title, content, authorId: req.user._id });
    res.status(201).json({ success: true, data: post });
  } catch (err) {
    next(err);
  }
};

// Get Posts 
export const getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find().populate("authorId", "firstName lastName email");
    res.json({ success: true, data: posts });
  } catch (err) {
    next(err);
  }
};
