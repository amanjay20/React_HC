
import { useState } from 'react'
import './App.css'

function App() {
  const [email, setemail] = useState("");
  const [password,setPassword] = useState("")
  const [name, setName] = useState("")
  const [phone,setPhone] = useState("")
  const handleSubmit = (e) =>{
    e.preventDefault()
    console.log(name)
    console.log(phone)
    console.log(email)
    console.log(password)
    setName("")
    setPhone("")
    setemail("")
    setPassword("")

  }

  return (
    <>
    <form onSubmit={handleSubmit}>
      <input
        placeholder='Name'
        value={name}
        onChange={(e) => {
          setName(e.target.value);

        }}
        
      />
      <br />
      <input
        placeholder='Email'
        value={email}
        onChange={(e) => {
          setemail(e.target.value);

        }}
        
      />
      <br />
      <input
        placeholder='Phone'
        value={phone}
        onChange={(e) => {
          setPhone(e.target.value);

        }}
        
      />
      <br />
      <input type="text"
      placeholder='Password'
      value={password}
      onChange={(e)=> setPassword(e.target.value)} />
      <br />
      <button disabled={email.trim()==="" 
      || password.trim()==="" 
      || name.trim()==="" 
      || phone.length<10
      || phone.length>10}
      >Submit</button>

    </form>
      
    </>


  )
}

export default App
