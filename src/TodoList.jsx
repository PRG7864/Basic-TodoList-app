import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
export default function TodoList() {

    let [Todos, setTodos] = useState([{ task: "Sample Task", id: uuidv4() }]);
    let [newTodo, setnewTodo] = useState("");

    let addNewTodo = () => {
        setTodos([...Todos, { task: newTodo, id: uuidv4() }]);
        setnewTodo("");
    }
    let updateNewTodo = (event) => {
        setnewTodo(event.target.value);
    }
    let deleteTodo = (id) =>{
        setTodos(Todos.filter((todo)=> todo.id !== id));
    }
    return (
        <div>
            <input placeholder="Add a Task" value={newTodo} onChange={updateNewTodo}></input>
            <br />
            <button onClick={addNewTodo}>Add Task</button>
            <h4>Todo List</h4>
            <ul>
                {Todos.map((todo) => (
                    <li key={todo.id}>
                        <span>{todo.task}</span>
                        &nbsp;&nbsp;&nbsp;
                        <button onClick={() =>deleteTodo(todo.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}