// src/pages/CreatePost.js
import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const CreatePost = () => {
  const [form, setForm] = useState({ title: "", body: "" });

  const onSubmit = async (e) => {
    e.preventDefault();
    await axios.post("/api/posts", form);
    alert("Post created!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded shadow-lg"
    >
      <h2 className="text-3xl font-bold mb-6 text-indigo-600">Create New Post</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full p-3 border rounded"
        />
        <ReactQuill
          theme="snow"
          value={form.body}
          onChange={(value) => setForm({ ...form, body: value })}
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded"
        >
          Publish
        </button>
      </form>
    </motion.div>
  );
};

export default CreatePost;
