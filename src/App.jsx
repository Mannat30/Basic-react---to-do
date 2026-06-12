import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Greeting from "./components/Greeting";

function App() {
   const[task,setTask]=useState("");
   const[tasks,setTasks]=useState([]);
   function add(){
    if(task.trim()==""){
      return;
    }
    setTasks([...tasks,{
      text:task,
      completed:false
    }])
    setTask("");
   }
   function remove(indexx){
    const update=tasks.filter((item ,index)=>
      index!==indexx
    );
    setTasks(update);
   }
   function complete(indexx){
    const update=tasks.map((item,index)=>{
      if(index==indexx){
        return{
          ...item,
          completed:!item.completed
        };
      
      }
      return item;
    });
    setTasks(update);
  }

   
   return(
    <div>
      <input type="text"value={task}onChange={(e)=>setTask(e.target.value)}></input>
      <button onClick={add}>Add</button>
      <ul>
        {
        tasks.map((item,index) => (
        
          <li key={index}>
<span style={{
  textDecoration:item.completed?"line-through":"none"
}}>
  {item.text}
</span>
<button onClick={()=>complete(index)}>Complete</button>
<button onClick={()=>remove(index)}>Delete</button>
          </li>
   
        ))
      
    }
    
  
      
      </ul>
    </div>
    
    
   );
  }
   
  
 

export default App
