import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../context/AuthContext";

// ========== FULL CATEGORY LIST (original + 10 extra) ==========
const categories = [
  {
    name: "Fashion",
    description: "Explore the latest trends in fashion.",
    slug: "fashion",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Tech",
    description: "Stay updated with the latest in technology.",
    slug: "tech",
    image: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Travel",
    description: "Plan your next travel adventure.",
    slug: "travel",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  },
  // Extra categories I suggested earlier:
  {
    name: "Gaming",
    description: "News, reviews, and updates on video games.",
    slug: "gaming",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Science",
    description: "Articles on scientific discoveries and research.",
    slug: "science",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Photography",
    description: "Articles on photography techniques and equipment.",
    slug: "photography",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Parenting",
    description: "Advice and articles on parenting and family life.",
    slug: "parenting",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Finance",
    description: "Financial news, tips, and advice.",
    slug: "finance",
    image: "https://images.unsplash.com/photo-1508385082359-f1eb4b974179?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Art",
    description: "Explore different forms of art and artists.",
    slug: "art",
    image: "https://images.unsplash.com/photo-1497493292307-31c376b6e479?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "DIY",
    description: "Do-it-yourself projects and crafting ideas.",
    slug: "diy",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Music",
    description: "Articles on music, artists, and genres.",
    slug: "music",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Health",
    description: "Learn about health and wellness.",
    slug: "health",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Business",
    description: "Business news, tips, and strategies.",
    slug: "business",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
  },
];

// ========== DEMO BLOG DATA ==========
const categoryBlogs = {};
categories.forEach(cat => {
  categoryBlogs[cat.slug] = [
    {
      _id: cat.slug + "-1",
      title: `${cat.name} Sample Blog`,
      body: `This is a placeholder blog for ${cat.name}. Replace with API data.`,
      author: "Admin",
      image: cat.image,
      createdAt: new Date(),
    },
  ];
});

// ========== FRAMER VARIANTS ==========
const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, type: "spring", bounce: 0.35 } },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.25 } },
};
const cardsStagger = { visible: { transition: { staggerChildren: 0.08 } } };
const cardItem = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.3 } } };
const blogSidePanel = {
  hidden: { x: 80, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { type: "spring", bounce: 0.25, duration: 0.35 } },
  exit: { x: 80, opacity: 0, transition: { duration: 0.2 } },
};

export default function Header() {
  const { user } = useContext(AuthContext);
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/30 border-b border-white/20 shadow-lg">
        <nav className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
          <Link to="/" className="text-3xl font-bold text-indigo-700 hover:text-indigo-900">
            MERN Blog
          </Link>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCatModalOpen(true)}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
            >
              Categories
            </button>
            <Link to="/" className="hidden md:block text-indigo-700 hover:text-indigo-900">
              Home
            </Link>
            {user ? (
              <>
                <Link to="/create" className="text-indigo-700 hover:text-indigo-900">
                  Create Blog
                </Link>
                <Link to="/all-blogs" className="text-indigo-700 hover:text-indigo-900">
                  All Blogs
                </Link>
                <Link to="/edit-blog" className="text-indigo-700 hover:text-indigo-900">
                  Edit Blog
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="text-indigo-700 hover:text-indigo-900">
                  Login
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>

      {/* Categories Modal */}
      <AnimatePresence>
        {catModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={modalVariants}
            onClick={() => { setCatModalOpen(false); setSelectedCategory(null); setSelectedBlog(null); }}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 max-w-6xl w-full max-h-[85vh] overflow-y-auto shadow-xl relative flex flex-col md:flex-row gap-8"
              onClick={(e) => e.stopPropagation()}
            >
              {!selectedCategory ? (
                <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 flex-1"
                  initial="hidden" animate="visible" variants={cardsStagger}>
                  {categories.map(cat => (
                    <motion.div key={cat.slug} className="rounded-xl shadow-md bg-white hover:scale-105 hover:shadow-lg transition cursor-pointer flex flex-col"
                      variants={cardItem}
                      whileHover={{ y: -5, scale: 1.07, boxShadow: "0 0 14px rgba(143,90,255,0.6)" }}
                      onClick={() => setSelectedCategory(cat)}>
                      <img src={cat.image} alt={cat.name} className="h-40 w-full object-cover rounded-t-xl" />
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <h3 className="text-xl font-semibold text-indigo-700 mb-2">{cat.name}</h3>
                        <p className="text-gray-600 text-sm mb-4">{cat.description}</p>
                        <span className="text-indigo-600 font-semibold hover:underline">See Blog →</span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div className="flex-1" initial="hidden" animate="visible" variants={cardsStagger}>
                  <button onClick={() => { setSelectedCategory(null); setSelectedBlog(null); }}
                    className="mb-4 text-indigo-600 font-semibold hover:underline">
                    ← Back to Categories
                  </button>
                  <h3 className="text-2xl font-bold text-indigo-700 mb-2">{selectedCategory.name}</h3>
                  <p className="mb-4 text-gray-700">{selectedCategory.description}</p>
                  <motion.div className="grid grid-cols-1 gap-8">
                    {(categoryBlogs[selectedCategory.slug] || []).map(post => (
                      <motion.div key={post._id} className="shadow rounded-xl overflow-hidden bg-white/90 flex hover:scale-105 hover:shadow-indigo-300 cursor-pointer"
                        variants={cardItem}
                        whileHover={{ scale: 1.03, boxShadow: "0 0 18px rgba(184,131,215,0.8)" }}
                        onClick={() => setSelectedBlog(post)}>
                        <img src={post.image} className="w-48 h-40 object-cover" alt={post.title} />
                        <div className="p-5 flex-1">
                          <h4 className="text-lg font-semibold mb-1 text-indigo-700">{post.title}</h4>
                          <p className="text-gray-700 line-clamp-3">{post.body}</p>
                          <div className="mt-3 text-xs flex justify-between text-gray-500">
                            <span>By {post.author}</span>
                            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              )}

              {/* Blog Details Side Panel */}
              <AnimatePresence>
                {selectedBlog && (
                  <motion.div key="blogDetail" className="md:w-[380px] flex-shrink-0 bg-white rounded-2xl shadow-2xl px-7 py-6 ml-0 md:ml-8 absolute right-2 top-2 bottom-2 flex flex-col"
                    initial="hidden" animate="visible" exit="exit" variants={blogSidePanel}>
                    <button onClick={() => setSelectedBlog(null)}
                      className="text-indigo-600 font-semibold hover:underline self-end mb-1">
                      Close
                    </button>
                    <h2 className="text-2xl font-bold text-indigo-700 mb-2">{selectedBlog.title}</h2>
                    <img src={selectedBlog.image} alt={selectedBlog.title} className="w-full h-40 object-cover rounded-xl mb-3" />
                    <div className="text-gray-800 mb-4">{selectedBlog.body}</div>
                    <div className="text-xs text-gray-500 mt-auto flex justify-between">
                      <span>By {selectedBlog.author}</span>
                      <span>{new Date(selectedBlog.createdAt).toLocaleDateString()}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {!selectedCategory && (
                <button onClick={() => { setCatModalOpen(false); setSelectedCategory(null); setSelectedBlog(null); }}
                  className="absolute top-6 right-8 bg-indigo-600 text-white rounded-md px-6 py-2 hover:bg-indigo-700">
                  Close
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
