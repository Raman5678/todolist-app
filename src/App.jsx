import {useState} from 'react';

export function App() {
  let [tasks, setTask] = useState([]);
  let [input, setInput] = useState("");

  function updateTask(index) {
    const updatedTasks = tasks.map((task, i) => {

      if(i === index) {
        return {...task, status: 'done'}
      }
      
      return task;
    });

    setTask(updatedTasks);
  }

  function deleteTask(index) {
    setTask(tasks.filter((_, i) => i !== index));
  }  

  return (
    
    <div>
      <input type = "text" onChange={(event) => {setInput(event.target.value)} }/>
      <button onClick={() => {
        setTask([...tasks,{title:input, status:'pending'}])
        console.log(tasks);
      }}>Add Task</button>

      <ul>
        {tasks.map((task, index)=><li key ={index}>
          {task.title} - {task.status}
          <button onClick={()=> updateTask(index)}>done</button>
          <button onClick= {()=> deleteTask(index)}>Delete</button>
        </li>)}
      </ul>
    </div>
  );
}