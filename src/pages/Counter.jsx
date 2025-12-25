import React, {useRef, useEffect, useState} from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  const prevCount = useRef()
  useEffect(()=> {
    prevCount.current = count;
  },[count]);

  return (
<>
<h1>Current count: {count}</h1>
<h2>Previous count: {prevCount.current}</h2>

<button onClick={() => setCount(count +1)}> +</button>
</>  
  )
}

export default Counter;