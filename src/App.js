import React,{useState} from 'react';
import './App.css';
import Counter from './components/counter';
import ListView from './components/ListView';

function App() {
  const[list,setList]=useState([]);

  const handleAdd = (value) => {
    setList([...list,value]);
  };
  return(
    <div>
      <h1>RAIQA Health Assignment</h1>
      <Counter onAdd={handleAdd} />
      <ListView list={list} />
    </div>

  
  );
}

export default App;
