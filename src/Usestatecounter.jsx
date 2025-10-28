import React, { useState } from 'react'

const Usestatecounter = () => {

    const [count,setCount] = useState(0)

    function decrementCounter(){
        setCount(count-1)
    }

    const [input,setInput] = useState('')
    function handleInput(e){
        setInput(e.target.value)
    }

    const [toggle,setToggle] = useState(true)
    const [color,setColor] = useState('')

    const[todo,setTodo] = useState([])
    const [todoinput,settodoInput] = useState('')

    const updateTodo = ()=>{
        if (todoinput.trim()!=''){
          setTodo([...todo,todoinput])
          settodoInput('')
        }
    }

    //search todo
    const [searchInput,setsearchInput] = useState('')
    const [searchedval, setSearchedVal] = useState([]);
    const [isSearching, setIsSearching] = useState(false);

    function searchvalue(){

      if (searchInput.trim===''){
        setIsSearching(false)
        setSearchedVal([])
        return
      }

      const filtered = todo.filter((todos)=>todos.toLowerCase().includes(searchInput.toLowerCase()))
      setSearchedVal(filtered)
      setIsSearching(true)
    }
    

    
  return (
    <div>
      <h1>Examples of usestate..!</h1>
      <h2>hello {input}</h2>
      <h3>Count:{count}</h3>
      <button onClick={()=>setCount(count+1)}>+</button>
      <button onClick={decrementCounter}>-</button>
      <button onClick={()=>setCount(prev=>prev+2)}>increment by 2</button>
      <button onClick={()=>setCount(0)}>reset</button>

      <input type='text' placeholder='Enter text here..' onChange={handleInput}/>
      
      {toggle&&<h1 style={{color:color}}>This is a toggle message</h1>}
      <div>
      <button onClick={()=>{setToggle(!toggle)}}>{toggle?'hide':'show'}</button>
      <button onClick={()=>setColor('red')}>Red</button>
      <button onClick={()=>setColor('blue')}>Bue</button>
      <button onClick={()=>setColor('green')}>Green</button>
      <button onClick={()=>setColor('')}>default</button>
      </div>
      <div>
        <h1>To-Do</h1>
        <input type='text' value={todoinput} placeholder='type here..' onChange={(e)=>{settodoInput(e.target.value)}}/>
        <button onClick={updateTodo} >Add value</button>
        <input type='text' value={searchInput} placeholder='search here..' onChange={(e)=>setsearchInput(e.target.value)}/>
        <button onClick={searchvalue}>search</button>
        <h2>{isSearching?(searchedval.length>0?searchedval.map((val,index)=>(<li key={index}>{val}</li>)):<li>No result found</li>):todo.map((val,index)=>(<li key={index}>{val}</li>))}</h2>
        </div> 
    </div>
  )
}

export default Usestatecounter
