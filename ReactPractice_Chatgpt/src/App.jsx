
import { useState } from 'react'
import './App.css'

function App() {
  const [msg, setMsg] = useState("Hello");

  return (
    <>
      <input
        value={msg}
        onChange={(e) => {
          setMsg("React");
        }}
      />
    </>


  )
}

export default App
