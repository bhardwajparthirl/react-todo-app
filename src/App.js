
import { useState } from 'react';
import './App.css';

function App() {
   const [input,setInput] = useState("");
   const [todoList,setTodoList]= useState([]);
   const addtodoItem = () => {
    if(input.trim() === "") return;
    const item ={
      id: Date.now(),
      text:input.trim(),
      completed:false,
    }
    setTodoList([...todoList,item]);
    setInput("");
   }

   const toggleCompleted = (id) => {
    setTodoList(todoList.map(t =>{
      if(t.id === id){
        return{
        ...t,
        completed: !t.completed
        }
      }else{
        return t;
      }
    }))
   }

   const deleteTodo = (id) =>{
    setTodoList(
      todoList.filter( (t) => (t.id !== id))
   )
   }

  return (
    <div className="App">
      <h1>ToDo List</h1>
      <form
       onSubmit={(e) => {
        e.preventDefault();
        addtodoItem();
       }}
      >
   
        <input 
            type="text" 
            placeholder="Add a task" 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Add</button>
        </form>
     <ul>
      {todoList.map(t => 
      <li key={t.id} className='todo-item'>
        <input type="checkbox" checked={t.completed} onChange={() =>toggleCompleted(t.id)}/>
        <span className={t.completed ?"strike-through" : ""}>{t.text}</span>
        <button onClick={() => deleteTodo(t.id)}>Delete</button>
      </li>)}
     </ul>
    </div>
  );
}

export default App;
