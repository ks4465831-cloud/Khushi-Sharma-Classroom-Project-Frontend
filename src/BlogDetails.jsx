import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";
function BlogDetails(){
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Load from localStorage
        const storedBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
        const foundBlog = storedBlogs.find(b => b.id === id);
        setBlog(foundBlog || null);
    }, [id]);

    function handleDelete() {
        // Remove from localStorage
        const storedBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
        const updatedBlogs = storedBlogs.filter(b => b.id !== id);
        localStorage.setItem('blogs', JSON.stringify(updatedBlogs));
        navigate('/');
    }

    return(
        <div>
            {blog && (
                <div>
                    <h2>{blog.title}</h2>
                    <img src={blog.img} alt={blog.title} width={300} />
                    <p>{blog.body}</p>
                    <button onClick={handleDelete}>Delete</button>
                </div>
            )}
        </div>
    );
}

export default BlogDetails;
