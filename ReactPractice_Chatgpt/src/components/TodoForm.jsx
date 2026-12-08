import  { useState } from 'react'

function TodoForm({addtodo}) {
    const [todoText,setTodoText] =  useState("")
    

    // const addTodo = (todo)=>{
    //     setTodos((prev) => [todo,...prev])
    // }

    const add = (e) =>{
        e.preventDefault()
        const newTodo = {
            id:Date.now(),
            name: todoText,
            completed : false
        }
        addtodo(newTodo)
        setTodoText("")
    }
    

  return (
    <>
    <form action="" onSubmit={add}>
        <input type="text"
        value={todoText}
        placeholder='Add Todo'
        onChange={(e)=> setTodoText(e.target.value)}
        
        />
        <button type='Submit'>Add</button>
    </form>
    </>
  )
}

export default TodoForm