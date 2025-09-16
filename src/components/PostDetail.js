import React from "react";
import { useParams, Link } from "react-router-dom";

function PostDetail({ posts }) {
  const { id } = useParams();
  const post = posts.find((p) => p.id === id);

  if (!post) return <p>Post not found</p>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p><b>Author:</b> {post.author}</p>
      <p>{post.content}</p>
      <p><b>Tags:</b> {post.tags.join(", ")}</p>
      <Link to="/">⬅️ Back to Posts</Link>
    </div>
  );
}

export default PostDetail;
