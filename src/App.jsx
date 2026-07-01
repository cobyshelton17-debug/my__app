import './App.css';
import Todo from './Components/Todo.jsx'
import $ from './Components/$.jsx'
import Star from './Components/*.jsx'
import './todo.css'
import './modal.css'
import Modal from './Components/modal.jsx'

function App() {
  return (
    <div>
      <h1>My Todo List</h1>
      <div>
        <input type="text" onChange={(event) => console.log(event.target.value)} />
        <button>Add Todo</button>
      </div>
      <div className="todo__wrapper">
        <Todo title="Finish Frontend Simplified"
        paragraph="Code along blah blah blah"
        />
        <Todo title="Finish the Interview Section "
        paragraph="Do a good interview blah blah blah"
        />
        <Todo title="Land 100k Job"
        paragraph="Make that money blah blah blah"
        />
      </div>
    </div>
  );
}

export default App;