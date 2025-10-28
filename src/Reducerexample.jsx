import React, { useReducer } from 'react'


function reducer(state,action){
    switch(action.type){
        case 'increment':
            return state+1
        case 'decrement':
            return state-1
        case 'reset':
            return 0
        default:
            return state
    }
}

function colorReducer(color,action){
    switch(action.type){
        case 'red':
            return 'red'
        case 'yellow':
            return 'yellow'
        case 'blue':
            return 'blue'
        default:
            return color
    }
}

const handlUuser=(user,action)=>{
    switch(action.type){
        case 'increment':
            return {...user,age:user.age+1}
        case 'decrement':
            return{...user,age:user.age-1}
        case 'change':
            return{...user,name:action.payload}
        case 'toggle':
            return {...user,toggle:!user.toggle}
        default:
            return user
    }
}
const Reducerexample = () => {
    const[state,dispatch] = useReducer(reducer,0)
    const[color,setColor] = useReducer(colorReducer,'black')

    const initial_val = {name:'anu',age:10,toggle:true}
    const[user,setUser] = useReducer(handlUuser,initial_val)
  return (
    <div>
        <h1 style={{color:color}}>This is reducer workout </h1>
        <button onClick={()=>setColor({type:'red'})}>Red</button>
        <button onClick={()=>setColor({type:'yellow'})}>Yellow</button>
        <button onClick={()=>setColor({type:'blue'})}>Blue</button>
        <h1>{state}</h1>
        <button onClick={()=>dispatch({type:'increment'})}>+</button>
        <button onClick={()=>dispatch({type:'decrement'})}>-</button>
        <button onClick={()=>dispatch({type:'reset'})}>reset</button>

        {user.toggle&&<h1>{user.name}'s age is {user.age}</h1>}
        <input type='text' placeholder='Enter the user name...!' onChange={(e)=>setUser({type:'change',payload:e.target.value})}/>
        <button onClick={()=>setUser({type:'increment'})}>increase age</button>
        <button onClick={()=>setUser({type:'decrement'})}>decrease age</button>
        <button onClick={()=>setUser({type:'toggle'})}>toggle</button>

      
    </div>
  )
}

export default Reducerexample
