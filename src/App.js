import React, { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.slice(0, 12))
        setLoading(false)
      })
      .catch((err) => {
        setError("Failed to load data")
        setLoading(false)
      })

  }, [])

  if (loading) {
  return (
    <div className="status">
      <h2>Loading posts...</h2>
    </div>
  )
}

  if (error) {
  return (
    <div className="status">
      <h2>{error}</h2>
    </div>
  )
}

  return (
    <div className="container">
      <h1>Posts Explorer (React API App)</h1>

      <div className="grid">

        {posts.map((post) => (
          <div className="card" key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}

      </div>
    </div>
  )
}

export default App