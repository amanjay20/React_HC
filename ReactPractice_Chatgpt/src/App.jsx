/* eslint-disable no-unused-vars */

import { useState } from 'react'
import './App.css'
import Todo from './components/Todo'
import TodoForm from './components/TodoForm'

function App() {
 const [todos , setTodos] = useState([])
  const [editText, setEditText] = useState("")
  const [editingId, setEditingId] = useState(null)
  const [error,setError] = useState("")
 

  


const addtodo = (todo) => {
  if (todo.name.trim()==="") {
    return
  }
  setTodos( (prev)=> [todo,...prev])
}

const deleteTodo = (idtodelete) => {
  setTodos( prev => prev.filter( todo => todo.id !== idtodelete))
}

const toggleTodo = (idtoToggle) =>{
  setTodos( (prev)=>{
    return prev.map( (todo)=> 
      todo.id === idtoToggle 
    ? 
    {
      ...todo,
      completed : !todo.completed
    }
    : todo)
  })
}

const startEdit = ( todo ) =>{
  setError("")
  setEditingId(todo.id)
  setEditText(todo.name)
}

const saveEdit = (idtoEdit)=>{
if (editText.trim()===""){
  setError("Can't save empty text")
  return
}

  setTodos( (prev)=>
    prev.map( (todo)=>
      todo.id === idtoEdit
      ? {...todo,name: editText.trim()}
      : todo
    ))
    setEditingId(null)
    setEditText("")
    setError("")
}

const cancelEdit = ()=> {
  setEditingId(null)
  setEditText("")

}

 


 console.log(todos)
 

  

  return (
    <>
      <TodoForm addtodo={addtodo}/>
      <Todo 
      todos={todos}
      deleteTodo = {deleteTodo}
      toggleTodo = {toggleTodo}
      editText = {editText}
      setEditText = {setEditText}
      editingId = {editingId}
      setEditingId ={setEditingId}
      startEdit = {startEdit}
      saveEdit = {saveEdit}
      cancelEdit = {cancelEdit}
      error={error}
      setError={setError}
       />
      
    </>


  )
}

export default App
