import Post from "../models/Post.js";

export const getPosts = async (_, res) => {
  const posts = await Post.find()
    .populate("author", "username")
    .sort({ createdAt: -1 });
  res.json(posts);
};

export const createPost = async (req, res) => {
  const { title, content } = req.body;
  const post = await Post.create({ title, content, author: req.userId });
  res.json(post);
};
