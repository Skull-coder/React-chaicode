import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [videos, setVideos] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('https://api.freeapi.app/api/v1/public/youtube/videos')
      const data = await response.json()
      setVideos(data.data.data)
    }
    fetchData()
  }, [])

  return (
    <div id='container'>
      {videos.map((video) => (
        <div className='box' key={video.items.id}>
          <img width={video.items.snippet.thumbnails.default.width}
            height={video.items.snippet.thumbnails.default.height}
            src={video.items.snippet.thumbnails.default.url}
            alt={video.items.snippet.title} />
          <h2>{video.items.snippet.title}</h2>
          <p>{video.items.snippet.description}</p>
          <p>{video.items.snippet.channelTitle}</p>
        </div>
      ))}
    </div>
  )
}

export default App
