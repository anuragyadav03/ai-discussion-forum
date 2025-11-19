import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Sending data to our backend
      await axios.post("http://localhost:5000/api/posts", {
        title,
        content,
        author: "654321654321654321654321", // Dummy ID for now (until we add Login)
      });
      navigate("/"); // Go back to Home after success
    } catch (error) {
      console.error("Error creating post:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create a New Post</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Title:</label>
          <br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Content (Markdown):</label>
          <br />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{ width: "100%", height: "150px", padding: "8px" }}
          />
        </div>
        <button type="submit">Submit Post</button>
      </form>
    </div>
  );
};

export default CreatePost;
