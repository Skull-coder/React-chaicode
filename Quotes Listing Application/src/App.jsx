import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [quotes, setQuotes] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('https://api.freeapi.app/api/v1/public/quotes')
      const data = await response.json()
      setQuotes(data.data.data)
    }
    fetchData()
  }, [])

  return (
    <div className="quotes-container">
      {quotes.map((quote) => (
        <div className="quote-card" key={quote.id}>
          <h2 className="quote-content">"{quote.content}"</h2>
          <p className="quote-author">— {quote.author}</p>
          {quote.tags && quote.tags.length > 0 && (
            <p className="quote-tags">{quote.tags.join(', ')}</p>
          )}
        </div>
      ))}
    </div>
  )
}

export default App
