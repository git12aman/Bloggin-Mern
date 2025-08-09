import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "../axiosConfig";


// Demo fallback posts (replace with your API call results)
const fallbackPosts = [
  {
    _id: "1",
    title: "Your First Blog Post",
    body: "Welcome to your modern blog site with lively animated Recent Posts.",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80",
    author: "Jane Doe",
    createdAt: "2025-08-01",
  },
  {
    _id: "2",
    title: "Design Inspirations",
    body: "Enhance user experience with creative backgrounds and animations.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    author: "John Smith",
    createdAt: "2025-08-05",
  },
  {
    _id: "3",
    title: "Getting Started with MERN",
    body: "A quick guide to start your full stack journey.",
    image:
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
    author: "Dev Guru",
    createdAt: "2025-08-09",
  },
  {
    _id: "4",
    title: "Travel Tales",
    body: "Experience adventures from around the world!",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    author: "Traveler",
    createdAt: "2025-08-08",
  },
  {
    _id: "5",
    title: "Photography Art",
    body: "Learn how to capture moments beautifully.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80",
    author: "Photographer",
    createdAt: "2025-08-07",
  },
];


// Entry directions for fly-in
const directions = [
  { x: -400, y: 0 },
  { x: 400, y: 0 },
  { x: 0, y: -200 },
  { x: 0, y: 200 },
  { x: -320, y: -220 },
  { x: 320, y: -220 },
  { x: -320, y: 220 },
  { x: 320, y: 220 },
  { x: 0, y: 0 },
];


// Combined variants (now much faster)
const combinedVariants = {
  initial: (custom) => ({
    x: custom.entry.x,
    y: custom.entry.y,
    opacity: 0,
    scale: 0.85,
  }),
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" }, // **faster start**
  },
  floating: (custom) => ({
    y: [0, -7 * custom.factorY, 0, 7 * custom.factorY, 0],
    x: [0, 7 * custom.factorX, 0, -7 * custom.factorX, 0],
    transition: {
      duration: 5 + custom.factorX * 2, // a bit faster floating too
      repeat: Infinity,
      ease: "easeInOut",
      repeatType: "mirror",
    },
  }),
};


export default function Home() {
  const [posts, setPosts] = useState([]);
  const [customData, setCustomData] = useState([]);


  useEffect(() => {
    axios
      .get("/posts")
      .then((res) => {
        const data = res.data && res.data.length ? res.data : fallbackPosts;
        setPosts(data);
        setCustomData(
          data.map((_, i) => ({
            entry: directions[i % directions.length],
            factorX: Math.random() * 1.1 + 0.7,
            factorY: Math.random() * 1.1 + 0.7,
          }))
        );
      })
      .catch(() => {
        setPosts(fallbackPosts);
        setCustomData(
          fallbackPosts.map((_, i) => ({
            entry: directions[i % directions.length],
            factorX: Math.random() * 1.1 + 0.7,
            factorY: Math.random() * 1.1 + 0.7,
          }))
        );
      });
  }, []);


  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* === Background Layer === */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <div className="w-full h-full bg-gradient-to-br from-[#a259c3] via-[#2546b2] to-[#152a73] absolute" />
        {/* SVG Decorative Lines/Shapes */}
        <svg
          width="100%"
          height="100%"
          className="absolute left-0 top-0 z-1"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="80"
            y1="0"
            x2="600"
            y2="380"
            stroke="#52aaff"
            strokeWidth="2"
            opacity="0.18"
          />
          <line
            x1="120"
            y1="240"
            x2="980"
            y2="40"
            stroke="#e15ed8"
            strokeWidth="2"
            opacity="0.13"
          />
          <circle
            cx="100"
            cy="480"
            r="18"
            stroke="#52aaff"
            strokeWidth="2"
            fill="none"
            opacity="0.13"
          />
          <polygon
            points="450,170 470,120 490,170"
            stroke="#e15ed8"
            strokeWidth="2"
            fill="none"
            opacity="0.11"
          />
        </svg>
      </div>


      {/* === Foreground/Content === */}
      <div className="relative z-10 max-w-6xl mx-auto pt-24 pb-12 px-4">
        <h1 className="text-5xl font-extrabold text-white mb-10 text-center drop-shadow-lg">
          Recent Posts
        </h1>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <motion.div
              key={post._id}
              className="bg-white/80 rounded-xl shadow-lg overflow-hidden backdrop-blur-sm cursor-pointer transition-all"
              custom={customData[i]}
              variants={combinedVariants}
              initial="initial"
              animate={["animate", "floating"]}
              whileHover={{
                scale: 1.07,
                boxShadow: "0 0 28px 0 #a259c3",
              }}
            >
              {post.image && (
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-52 object-cover"
                />
              )}
              <div className="p-6 flex flex-col h-full">
                <h2 className="text-xl font-bold text-[#2546b2] mb-2 line-clamp-1">
                  {post.title}
                </h2>
                <p className="text-gray-700 mb-4 flex-1 line-clamp-3">
                  {post.body}
                </p>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>By {post.author}</span>
                  <span>
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}