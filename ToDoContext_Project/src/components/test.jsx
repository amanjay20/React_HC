/* eslint-disable react-hooks/rules-of-hooks */
import React, { useState } from 'react'

export default function test() {
    const [todo,setTodo] = useState("")
    const [ todos , setTodos ] = useState([])
    const addTodo = (todo)=>{
        setTodos((prev) => [todo,...prev] )
    }
    const add = (e)=>{
        e.preventDefault()
        addTodo({todo})
        setTodo("")

    }
  return (
    <div>
        <form onSubmit={add} action="">
            <input value = {todo}
            type="text" 
            placeholder='Add Todo' 
            onChange={(e)=> setTodo(e.target.value)}
            />
            <button type='submit'>Add</button>
        </form>
    </div>
  )
}
