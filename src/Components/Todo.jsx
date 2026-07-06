function  Todo({title, paragraph, clicked}) {
  
    return (
    <div className="todo">
        <h2>{title}</h2>
        <p>{paragraph}</p>
        <button onClick={clicked}>Delete</button>
    </div>
    )
}

export default Todo