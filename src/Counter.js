import React, { useState } from 'react';
 
  
const Counter = () => {  
  const [count, setCount] = useState(0);  
  
  const increment = () => {  
    setCount(count + 1);  
  };  
  
  const decrement = () => {  
    setCount(count - 1);  
  };  

  return (  
    <div>  
      <h2 class="class1"> Счетчик: {count}</h2>  
      <button class = "class2" onClick={increment}>+</button>  
      <button class = "class3" onClick={decrement}>-</button>  
    </div>  
  );  
};  
  
export default Counter;  
