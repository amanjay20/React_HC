// import React from 'react'

// import { useState } from "react"

function Todo({ todos, deleteTodo, toggleTodo, editText, setEditText, editingId, startEdit, saveEdit, cancelEdit, error }) {




  return (
    <div>
      {todos.map((todo) => (
        <div key={todo.id}>
          {editingId === todo.id
            ? (
              <>
                <input type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)} />
                  {error && <p>{error}</p>}
                <button onClick={() => saveEdit(todo.id)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            )
            :
            (
              <>
                <input type="checkbox" onClick={() => toggleTodo(todo.id)} />
                <span style={{ textDecorationLine: todo.completed ? "line-through" : "none" }}>{todo.name}</span>
                <button disabled={todo.completed} onClick={() => startEdit(todo)}>Edit</button>
                <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              </>
            )}

        </div>
      ))}
    </div>
  )
}

export default Todo