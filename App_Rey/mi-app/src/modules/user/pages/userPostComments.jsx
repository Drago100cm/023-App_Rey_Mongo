import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/config";
import "./comments.css";

export default function UserPostComments() {
  const { userId, postId } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPostAndComments();
  }, [postId]);

  const fetchPostAndComments = async () => {
    try {
      setLoading(true);
      const [postResp, commentsResp] = await Promise.all([
        api.get(`/posts/${postId}`),
        api.get(`/posts/${postId}/comments`),
      ]);

      setPost(postResp.data);
      setComments(commentsResp.data);
    } catch (error) {
      console.error("Error cargando post o comentarios", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="loading">Cargando comentarios...</p>;
  if (!post) return <p>Post no encontrado</p>;

  return (
    <div className="comments-page">

      <button className="btn-back" onClick={() => navigate(-1)}>
        ← Volver a posts
      </button>

      {/* Card Post */}
      <div className="post-card-detail">
        <h2>{post.title}</h2>
        <p>{post.body}</p>
        <span className="post-id">Post #{post.id}</span>
      </div>

      <h3 className="comments-title">
        💬 Comentarios ({comments.length})
      </h3>

      <div className="comments-grid">
        {comments.map(c => (
          <div key={c.id} className="comment-card">
            <div className="comment-header">
              <strong>{c.name}</strong>
              <span>{c.email}</span>
            </div>
            <p>{c.body}</p>
          </div>
        ))}
      </div>

    </div>
  );
}