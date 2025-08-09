import React from "react";
export default function PostCard({ post }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 my-4">
      <h2 className="text-xl font-bold text-blue-800">{post.title}</h2>
      <div dangerouslySetInnerHTML={{ __html: post.content }} className="mt-2" />
      <div className="text-xs mt-2 text-gray-500">
        by {post.author?.username || "Anonymous"} &bull; {new Date(post.createdAt).toLocaleString()}
      </div>
    </div>
  );
}
