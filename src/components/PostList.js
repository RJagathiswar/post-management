import React from "react";
import { Link } from "react-router-dom";

function PostList({ posts, onDelete }) {
  return (
    <div>
      <h2>All Posts</h2>
      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <Link to={`/post/${post.id}`}>{post.title}</Link> by {post.author}
              {"  "}
              <button onClick={() => onDelete(post.id)}>❌ Delete</button>
              {"  "}
              <Link to={`/edit/${post.id}`}>✏️ Edit</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PostList;
