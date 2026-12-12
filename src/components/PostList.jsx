import PostCard from "./PostCard";
import "/src/style/PostList.css";

export default function PostList({ posts, auteurs }) {
  if (posts.length === 0)
    return <p className="post-list-empty">Aucun article trouvé.</p>;
  return (
    <div className="post-list">
      {posts.map((elem, index) => {
        return (
          <PostCard post={elem} auteur={auteurs[elem.userId]} key={elem.id} />
        );
      })}
    </div>
  );
}
