import React, { useEffect, useState } from 'react'
import Task from './components/Task'
import Tasklist from './components/tasklist'
import Progresstracker from './components/Progresstracker';

export default function App() {
  const[tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  });

  const addTask = (task) => {
    setTasks([...tasks, task]);
  }
  const updateTask = (updatedTask, index) => {
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    setTasks(newtask);
  }
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i != index));
  }

  const toggleComplete = (index) => {
  const updatedTasks = [...tasks];
  updatedTasks[index].completed = !updatedTasks[index].completed;
  setTasks(updatedTasks);
};

  
  const clearTasks = () => {
    setTasks([]);
    }

  return (
    <div>
      <h1>PlanPal</h1>
      <p><i>Your everyday planning companion</i></p>
      <Task  addTask={addTask}/>
      <Tasklist tasks={tasks}
      updateTask={updateTask}
      deleteTask={deleteTask}/>
      <Progresstracker tasks = {tasks}/>
      
      {tasks.length>0 && 
      (<button onClick= {clearTasks} className='clear-btn'>Clear all Tasks</button>)}

    </div>
  )
}
