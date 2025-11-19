import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch posts from backend on load
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/posts");
        setPosts(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Recent Discussions</h1>
        <Link to="/create">
          <button style={{ padding: "10px 20px", cursor: "pointer" }}>
            + Ask Question
          </button>
        </Link>
      </div>

      {loading ? (
        <p>Loading discussions...</p>
      ) : (
        <div style={{ marginTop: "20px" }}>
          {posts.length === 0 ? (
            <p>No discussions yet. Be the first to ask!</p>
          ) : (
            posts.map((post) => (
              <div
                key={post._id}
                style={{
                  border: "1px solid #ddd",
                  padding: "15px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                }}
              >
                <h3 style={{ margin: "0 0 10px 0" }}>{post.title}</h3>
                <p style={{ color: "#555" }}>
                  {post.content.substring(0, 100)}...
                </p>
                <small style={{ color: "#888" }}>
                  Posted by: {post.author ? post.author.username : "Unknown"}
                </small>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
