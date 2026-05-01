import Blog from "./Blog";
import { Link } from "react-router";
import { createContext, useEffect, useState } from "react";
const LikeContext = createContext();

function BlogList() {
  const [posts, setPosts] = useState([]);
  const [like] = useState(5);
  const [isdataLoading, setIsDataLoading] = useState(true);
  
  useEffect(()=>{
    // Load from localStorage
    const storedBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
    setPosts(storedBlogs);
    setIsDataLoading(false);
    
    // Refresh on storage changes (when new blog is added)
    const handleStorageChange = () => {
      const updated = JSON.parse(localStorage.getItem('blogs') || '[]');
      setPosts(updated);
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  },[]);
  
  // Also poll for changes
  useEffect(() => {
    const interval = setInterval(() => {
      const updated = JSON.parse(localStorage.getItem('blogs') || '[]');
      setPosts(updated);
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div>
      <LikeContext.Provider value={like}> 
        {isdataLoading ? <p>Loading...</p> : null}
        {posts.length === 0 && !isdataLoading ? <p>No blogs yet. Click "New Blog" to add one!</p> : null}
        {posts.map(post=>(
          <div key={post.id}>
            <Link to={`/blogs/${post.id}`}>
              <Blog blog={post} /> 
            </Link>              
          </div>
        ))}
      </LikeContext.Provider>
    </div>
  );
}
export default BlogList;
export {LikeContext};
