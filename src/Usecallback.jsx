import React, { useCallback, useState } from 'react'

const Usecallback = ({onClick,parentCount}) => {

    const[count,setcount] = useState(0)
    const[input,setInput] = useState('')
    const handleClick=useCallback(()=>{
        setcount(count+1)
        alert('rendered')
    },[count])

  
  return (
    <div>
        <h1>UseCallback practical</h1>
        <h1>child count: {count}</h1>
      <button onClick={handleClick}>+</button>
      <input type='text' onChange={(e)=>setInput(e.target.value)}/>
      <h1>counts from user:{parentCount}</h1>
      <button onClick={onClick}>count from parent</button>
    </div>
  )
}

export default Usecallback
 