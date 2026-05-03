import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [meal, setMeal] = useState([])

  useEffect(() => {
    async function fetchMeal() {
      const response = await fetch('https://api.freeapi.app/api/v1/public/meals')
      const data = await response.json()
      setMeal(data.data.data)
    }
    fetchMeal()
  }, [])

  return (
    <div className='app-wrapper'>
      <h1 className='page-title'>Meal Listing Interface</h1>
      
      <div id='container'>
        {meal.map((item) => (
          <div className='box' key={item.idMeal}>
            <img src={item.strMealThumb} alt={item.strMeal} />
            <div className='box-content'>
              <h2>{item.strMeal}</h2>
              <p className='category'>{item.strCategory}</p>
              <p className='instructions'>{item.strInstructions}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App