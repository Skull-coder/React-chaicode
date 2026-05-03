import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('https://api.freeapi.app/api/v1/public/randomproducts')
      const data = await response.json()
      setProducts(data.data.data)
    }
    fetchData()
  }, [])

 return (
   <div id='container'>
    {products.map((product) => (
      <div className='box' key={product.id}>
        {/* Only render the first image if the array exists and has items */}
        {product.images && product.images.length > 0 && (
          <img src={product.images[0]} alt={product.title} />
        )}

        <h2>{product.title}</h2> 
        <p>{product.description}</p>
        <p>${product.price}</p> {/* Added a $ symbol for formatting */}
        <p>{product.category}</p> {/* Changed to category (usually singular in APIs) */}
      </div>
    ))}
   </div>
  )
}

export default App
