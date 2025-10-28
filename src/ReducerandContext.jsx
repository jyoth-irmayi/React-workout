import React, { useContext } from 'react'
import { userContext } from './Contexts'

const ReducerandContext = () => {

    const{state,dispatch} = useContext(userContext)
  return (
    <div>
      <h1>helllooooooo alll....</h1>
      <h2 style={{color:state.color}}>The use name is {state.name} and age is {state.age}</h2>
      <input type='text' placeholder='Enter name here..' onChange={(e)=>dispatch({type:'change',payload:e.target.value})}/>
      <button onClick={()=>dispatch({type:'increase'})}>increase age</button>
      <button onClick={()=>dispatch({type:'decrease'})}>decrease age</button>
      <button onClick={()=>dispatch({type:'changecolor',payload:'blue'})}>Change color</button>
    </div>
  )
}

export default ReducerandContext
