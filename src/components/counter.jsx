import React, { useState} from 'react';

function Counter({onAdd}) {
    const[count, setCount]=useState(0);

    const increment=() => {
        setCount(count+1);
    };

    const decrement =()=> {
        if(count>0){
            setCount(count-1);
        }
    };

    const addToList = () => {
        if(count>0){
            onAdd(count);
            setCount(0);
        }
    };

    return(
        <div className="counter">
            <h2>Counter:{count}</h2>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <button onClick={addToList}>Add</button>
        </div>

    );

}

export default Counter;