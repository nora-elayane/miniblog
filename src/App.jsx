import Header from "./components/Header";
import PostList from "./components/PostList";
import { posts, users } from "./data/local";
import { auteursParId } from "./utils/utils";

function App() {
  return (
    <>
      <Header titre={"Header title"} sousTitre={"sousTitle"} />
      <PostList posts={posts} auteurs={auteursParId(users)} />
    </>
  );
}

export default App;
