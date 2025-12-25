import React,{useState} from 'react'

const NewTodo = (props) => {
    const [todo, setTodo] = useState({title: "", desc: ""});
    const {title,desc} = todo;

    const handleChange = (e) =>{
        const name = e.target.name;
        setTodo((previousTodo)=>{
         return {...previousTodo, [name] : e.target.value}
        }) 
    }

    const handleSubmit = (e) =>{
        e.preventDefault();
        props.onAddTodo(todo);
        setTodo({title:"", desc: ""});
        
    }
  return (
    <div>
      <form className='form' onSubmit={handleSubmit}>
        <div className='form-control'>
            <label htmlFor="title">Title :</label> 
            <input type="text" name='title' id='title' value={title} onChange={handleChange}/>
        </div>
        <div className='form-control'>
            <label htmlFor="desc">Description :</label> 
            <textarea type="text" name='desc' id='desc' value={desc} onChange={handleChange}/>
        </div>
        <button type='submit' className='form_button'>Add todo</button>
      </form>
    </div>
  )
}

export default NewTodo
