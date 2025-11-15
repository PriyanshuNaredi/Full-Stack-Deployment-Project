import { useState, useEffect } from 'react'
import './App.css'

function App() {
  
  const [data, setData] = useState("");

  
  useEffect(() => {
    fetch("http://localhost:4000/api/message")
      .then(response => response.json())
      .then(data => setData(data.message))
  }, [])

  return (
    <>
      <h1>Hello World</h1>
      <h3>Data {data}</h3>
    </>
  )
}

export default App
