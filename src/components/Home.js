import React,{useState} from 'react'
import { v4 as uuidv4 } from 'uuid';
import Todos from './Todos'
import NewTodo from './NewTodo'

const Home = () => {
    const [todos, setTodos] = useState([]);
    const handleAddTodo = (todo) =>{
        setTodos((prevTodo)=>{
            return [...prevTodo, {id :uuidv4(), todo}]
        })
        
    }
    const handleRemoveTodo = (id) =>{
        console.log(id);
        
        setTodos((previousTodos)=>{
            const filterTodos = previousTodos.filter((todo)=> todo.id !== id);
            return filterTodos;
        })
    }
  return (
    <div className='container'>
      <h1>Todo app</h1>
      <NewTodo onAddTodo={handleAddTodo}/>
      <Todos todos={todos} onRemoveTodo={handleRemoveTodo}/>
    </div>
  )
}

export default Home
