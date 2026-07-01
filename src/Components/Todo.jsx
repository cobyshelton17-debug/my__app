function  Todo({title, paragraph}) {
   function deleteTodo(id) {
   }
   
    return (
    <div className="todo">
        <h2>{title}</h2>
        <p>{paragraph}</p>
        <button onClick={() => deleteTodo(1)}>Delete</button>
    </div>
    )
}

export default Todo