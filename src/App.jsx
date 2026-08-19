import React, { useState } from 'react'
// import { BrowserRouter,Routes, Route } from 'react-router-dom';


function App() {
  const [posts, setPosts] = useState([
    { title: 'First', content: 'test post' },
  ])

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleAddPost = (e) => {
    e.preventDefault()
    const newPost = {
      title: title,
      content: content
    }
    setPosts([newPost, ...posts])
    setTitle('')
    setContent('')
  }

  const handleDeletePost = (id) => {
    setPosts(posts.filter((post) => post.id !== id))
  }

  return (
    <div>
      <h1>My Blog App</h1>

      <h2>Add Post</h2>
      <form onSubmit={handleAddPost}>
        <div>
          <label>Title: </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label>Content: </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <br />
        <button type="submit">Add Post</button>
      </form>

      <hr />

      <h2>All Posts</h2>
      {posts.map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <button onClick={() => handleDeletePost(post.id)}>Delete</button>
          <hr />
        </div>
      ))}
    </div>
  )
}

export default App
