import { useState, useEffect } from 'react'

function App() {
  const [cat, setCat] = useState(0)

  useEffect(() => {
    async function fetchData() {
      const response = await fetch('https://api.freeapi.app/api/v1/public/cats/cat/random')
      const data = await response.json()
      setCat(data.data)
    }
    fetchData()
  }, [])

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        padding: "20px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        background: "#f9f9f9",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}
    >
      <h1
        style={{
          marginBottom: "20px",
          color: "#333"
        }}
      >
        Random Cat Viewer
      </h1>

      <img
        src={cat.image}
        alt="Random Cat"
        style={{
          width: "200px",
          height: "200px",
          objectFit: "cover",
          borderRadius: "10px",
          marginBottom: "15px"
        }}
      />

      <p
        style={{
          fontSize: "18px",
          fontWeight: "bold",
          margin: "10px 0",
          color: "#222"
        }}
      >
        {cat.name}
      </p>

      <p
        style={{
          fontSize: "14px",
          color: "#555",
          lineHeight: "1.5"
        }}
      >
        {cat.description}
      </p>
    </div>
  )
}

export default App