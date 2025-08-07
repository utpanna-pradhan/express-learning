import { useState , useEffect } from 'react';
import axios from 'axios';
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])
  useEffect(()=>{
    axios.get("/api/jokes")
    .then((response)=>{
      setJokes(response.data)
    })
    .catch((error)=>{
      console.log("error fetching issue",error)
    })
  })
  return (
  <div className="App">
  <h1>Jokes</h1>
  <p>Number of jokes : {jokes.length}</p>
  {
    jokes.map((joke,index)=>
      <div key={joke.id}>
        <div className="card">
          <h2>{joke.title}</h2>
          <p>{joke.content}</p>
        </div>
      
      </div>
    )
  }
  </div>
  )
}

export default App
