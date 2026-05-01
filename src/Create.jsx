import { useState } from 'react';

function Create() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [img, setImg] = useState('');
  const [author, setAuthor] = useState('mario');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    
    const blog = { 
      title, 
      body, 
      img, 
      author,
      id: Date.now().toString()
    };
    
    // Get existing blogs from localStorage
    const existingBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
    
    // Add new blog
    const updatedBlogs = [...existingBlogs, blog];
    localStorage.setItem('blogs', JSON.stringify(updatedBlogs));
    
    // Navigate to home
    window.location.href = '/';
  }
  return (
    <div className="create">
      <h2>Add a New Blog</h2>
      <form onSubmit={handleSubmit}>
        <label>Blog Title:</label>
        <input 
          type="text" 
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

         <label>Blog Image:</label>
        <input 
          type="text" 
          required
          value={img}
          onChange={(e) => setImg(e.target.value)}
        />
        <label>Blog Body:</label>
        <textarea
          required
          value={body}
          onChange={(e) => setBody(e.target.value)}
        ></textarea>
        <label>Blog Author:</label>
        <select
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        >
          <option value="mario">mario</option>
          <option value="yoshi">yoshi</option>
        </select>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add Blog'}
        </button>
      </form>
    </div>
  );
}

export default Create;