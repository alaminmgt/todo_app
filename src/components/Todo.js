import React from 'react'

const Todo = (props) => {
    const {title,desc} = props.todo;
    const {id} = props;

    const handleClick = (id) =>{
      props.onRemoveTodo(id);
    }
  return (
    <div>
      <article className='todo'>
        <div>
            <h3 className='heading'>{title}</h3>
            <p>{desc}</p>
        </div>
        <div>
            <button className='btn' onClick={()=>{handleClick(id)}}>
                <i class="fa-solid fa-trash trash"></i>
            </button>
        </div>
      </article>
    </div>
  )
}

export default Todo
