import { v4 as uuidv4 } from 'uuid';
import {useState} from 'react';
export default function TodoList(){

    let [Todos, setTodos] = useState([{task: "Sample Task", id: uuidv4()}]);
    let [newTodo, setnewTodo] = useState("");

    let addNewTodo = ()=>{
        setTodos([...Todos, {task:newTodo, id: uuidv4()}]);
        setnewTodo("");
    }
    let updateNewTodo = (event)=>{
        setnewTodo(event.target.value);
    }
    return (
        <div>
            <input placeholder= "Add a Task" value={newTodo} onChange={updateNewTodo}></input>
            <br />
            <button onClick={addNewTodo}>Add Task</button>
            <h4>Todo List</h4>
            <ul>
                {Todos.map((todo)=>{
                    return<li key={todo.id}>{todo.task}</li>
                })}
            </ul>
        </div>
    )
}