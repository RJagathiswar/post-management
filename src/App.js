import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";
import seedPosts from "./data/seedPosts.json";

function App() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const storedPosts = localStorage.getItem("posts");
    if (storedPosts) {
      setPosts(JSON.parse(storedPosts));
    } else {
      localStorage.setItem("posts", JSON.stringify(seedPosts));
      setPosts(seedPosts);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = (newPost) => setPosts([...posts, newPost]);
  const updatePost = (updatedPost) =>
    setPosts(posts.map((p) => (p.id === updatedPost.id ? updatedPost : p)));
  const deletePost = (id) => setPosts(posts.filter((p) => p.id !== id));

  return (
    <Router>
      <div className="container">
        <h1>📌 Post Management System</h1>
        <nav>
          <Link to="/">Home</Link> | <Link to="/create">Create Post</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={<PostList posts={posts} onDelete={deletePost} />}
          />
          <Route path="/post/:id" element={<PostDetail posts={posts} />} />
          <Route path="/create" element={<PostForm onSave={addPost} />} />
          <Route
            path="/edit/:id"
            element={<PostForm posts={posts} onSave={updatePost} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
