import React, { useMemo, useState } from 'react'

const Usememo = ({data}) => {
    const[num,setNum] = useState(0)
    const double = useMemo(()=>{
        return num*2
    },[num])
  return (
    <div>
        <h1>Usememo practical</h1>
        <h2>doubled num {double}</h2>
        <h2>number:{num}</h2>
        <h1>count from parent: {data}</h1>
        <button onClick={()=>setNum(num+1)}>+</button>
      
    </div>
  )
}

export default Usememo
