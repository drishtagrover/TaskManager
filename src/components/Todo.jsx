import React, { useEffect, useState } from 'react'
import "./Todo.css"
import Edit from './Edit';
function Todo() {
    const [todos,setTodos]=useState([]);
    const [inputValue,setInputValue]=useState('')
    const [error,setError]= useState("");
    const [editId, setEditId]=useState(null)
    const [editValue, setEditValue]= useState('')
    useEffect(()=>{
        const storedTodos= JSON.parse(localStorage.getItem('todos'))
        if(storedTodos){
            setTodos(storedTodos);
        }
    },[])

    const addTodo =()=>{
        if(!inputValue.trim()){
            setError("Please enter a task ")
            return;
        }
        const newTodos=[...todos,
            {text: inputValue, completed:false}];
        setTodos(newTodos)
        setInputValue('')
        setError("")
        localStorage.setItem('todos', JSON.stringify(newTodos))
        
    }

    const removeTodo=(index)=>{
        const newTodos= [
            ...todos.slice(0,index),
            ...todos.slice(index+1)
        ];
        setTodos(newTodos);
        localStorage.setItem('todos',JSON.stringify(newTodos));
    }

    const toggleTodo =(index)=>{
        const newTodos= todos.map((todo,i)=>
            i===index ? {...todo,completed: !todo.completed} : todo
        )
        setTodos(newTodos)
        localStorage.setItem("todos", JSON.stringify(newTodos));
    }

    const editTodo =()=>{
        if(!editValue.trim()) return
        const updatedTodos= todos.map((todo,i)=>
        i===editId? {...todo,text:editValue}: todo);
        setTodos(updatedTodos);
        localStorage.setItem("todos",JSON.stringify(updatedTodos))
        setEditId(null)
        setEditValue("")
    }
    
  return (
    <div className='page'>
        <div className='todo-container'>
        <h1>Todo List</h1>
        <div className='input-row'>
        <input type='text' placeholder='Add a new Task' value={inputValue} onChange={(e)=> {setInputValue(e.target.value) 
            if (error) setError("");
        } 
        }/>
        <button onClick={addTodo}>Add</button>
        </div>
        { error && (
            <p style={{color:"red", marginTop:"5px"}}>{error}</p>
        )}
        {todos.length > 0 && (
        <ul>
            {todos.map((todo,index)=>(
                <li key={index}>
                    <input 
                    type='checkbox'
                    checked={todo.completed}
                    onChange={()=> toggleTodo(index)}
                    />
                <span className="todo-text" style={{textDecoration: todo.completed ? "line-through" : "none",
                    margin: "0 10px"
                }}>
                    {todo.text}
                </span>
                <button onClick={()=> removeTodo(index)} className='remove-btn'> Remove</button>
                <button onClick={()=>{
                    setEditId(index);
                    setEditValue(todo.text);
                }}>Edit</button>
                </li>
            ))}
        </ul>
        )}
        {editId!==null && (
            <Edit value={editValue} onChange={setEditValue} onSave={editTodo} onCancel={()=>setEditId(null)}/>
        )}
        </div>
    </div>
  )
}

export default Todo