import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function PostForm({ posts = [], onSave }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);
  const existingPost = posts.find((p) => p.id === id);

  const [formData, setFormData] = useState(
    existingPost || {
      id: Date.now().toString(),
      title: "",
      author: "",
      content: "",
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  );

  useEffect(() => {
    if (editing && existingPost) {
      setFormData(existingPost);
    }
  }, [editing, existingPost]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value, updatedAt: new Date().toISOString() });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...formData, tags: formData.tags.toString().split(",") });
    navigate("/");
  };

  return (
    <div>
      <h2>{editing ? "Edit Post" : "Create Post"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          required
        /><br />
        <input
          name="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleChange}
          required
        /><br />
        <textarea
          name="content"
          placeholder="Content"
          value={formData.content}
          onChange={handleChange}
          required
        /><br />
        <input
          name="tags"
          placeholder="Tags (comma separated)"
          value={formData.tags}
          onChange={handleChange}
        /><br />
        <button type="submit">💾 Save</button>
      </form>
    </div>
  );
}

export default PostForm;
