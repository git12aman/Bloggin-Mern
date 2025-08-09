import mongoose from "mongoose";
import dotenv from "dotenv";
import Post from "./models/Post.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Post.deleteMany({});
  await Post.insertMany([
    {
      title: "Welcome to MERN Blog!",
      body: "This is a preloaded blog to show homepage content instantly.",
      author: "Admin",
    },
    {
      title: "Getting Started with MERN Stack",
      body: "Learn how MongoDB, Express, React, and Node.js work together.",
      author: "Admin",
    },
  ]);
  console.log("Sample posts added ✅");
  mongoose.disconnect();
});
