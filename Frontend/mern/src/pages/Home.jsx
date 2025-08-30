
import { useEffect, useState } from 'react';

const Home = () => {
  const [posts, setPosts] = useState([]); 

  
  useEffect(() => {
    const fetchPosts = async () => {
    
      const mockPosts = [
        { _id: 1, title: 'First Post', content: 'This is the first post...', createdAt: new Date() },
        { _id: 2, title: 'Second Post', content: 'This is the second post...', createdAt: new Date() },
      ];
      setPosts(mockPosts);
    };

    fetchPosts();
  }, []); 
  return (
    <div className="home">
      <h2>All Blog Posts</h2>
      {posts.map((post) => (
        <div key={post._id} className="post">
          <h3>{post.title}</h3>
          <p>{post.content.substring(0, 100)}...</p> 
          <small>{new Date(post.createdAt).toDateString()}</small>
        </div>
      ))}
    </div>
  );
};

export default Home;