import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/config";
import "./post.css";

export default function UserPostsDetail() {
  const { userId } = useParams();
  const navigate = useNavigate();
  
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserAndPosts();
  }, [userId]);

  const fetchUserAndPosts = async () => {
    try {
      setLoading(true);
      const [userResponse, postsResponse] = await Promise.all([
        api.get(`/users/${userId}`),
        api.get(`/users/${userId}/posts`)
      ]);

      setUser(userResponse.data);
      setPosts(postsResponse.data);
    } catch (error) {
      console.error("Error al cargar datos del usuario", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="loading">Cargando información...</p>;
  if (!user) return <p>Usuario no encontrado</p>;

  return (
    <div className="users-page">

      <button className="btn-back" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      {/* Card Usuario */}
      <div className="user-card">
        <h2>{user.name}</h2>
        <p><strong>@{user.username}</strong></p>

        <div className="user-info">
          <span>📧 {user.email}</span>
          <span>📞 {user.phone}</span>
          <span>🌐 {user.website}</span>
          <span>🏢 {user.company?.name}</span>
        </div>
      </div>

      <h3 className="posts-title">Posts ({posts.length})</h3>

      <div className="posts-grid">
        {posts.map(post => (
          <div 
            key={post.id} 
            className="post-card"
            onClick={() => navigate(`/usuario/${userId}/post/${post.id}`)}
          >
            <h4>{post.title}</h4>
            <p>{post.body.substring(0, 140)}...</p>
            <span className="post-id">Post #{post.id}</span>
          </div>
        ))}
      </div>
    </div>
  );
}