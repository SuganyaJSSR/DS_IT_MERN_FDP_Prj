import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
const EffectWithAPI = () => {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        setPosts(res.data);
        console.log(res.data);
      })
      .catch((res) => {
        console.log(res);
      });
  }, []);
  return (
    <div>
      <h1>Work with Use Effect API</h1>
      <ol>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ol>
      <Link to="/learn-react">Back to Learning React</Link>
    </div>
  );
};
export default EffectWithAPI;
