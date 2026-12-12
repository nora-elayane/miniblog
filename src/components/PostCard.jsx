import { Children } from "react";
import "/src/style/PostCard.css";

export default function PostCard({ post, auteur, children }) {
  return (
    <article className="post-card">
      <h3 className="post-card-title">{post.title}</h3>
      <p className="post-card-body">{post.body}</p>
      {auteur !== undefined ? (
        <p className="post-card-author">{auteur}</p>
      ) : (
        <p className="post-card-author">Auteur inconnu</p>
      )}
      <>{children}</>
    </article>
  );
}
