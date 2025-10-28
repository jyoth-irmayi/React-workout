import React, { useContext, useState } from 'react'
import Contexts, { userContext } from './Contexts'

const Contextchild = () => {
    const {theme,setTheme} = useContext(Contexts)
    const username = useContext(userContext)
    const[name,setName] = useState('')
    const[val,setval] = useState(username)
    const[isClick,setIsclick] = useState(true)
    const handleClick=()=>{
        if(isClick){
            setTheme('red')
            setIsclick(false)
        }else{
            setTheme('black')
            setIsclick(true)
        }
    }

    const changeName=()=>{
        setval(name)
    }
    
  return (
    <div>
      <h2 style={{color:theme}}>This is innerchild component</h2>
      <h3>The username is {val}</h3>
      <input type='text' placeholder='type name here..' onChange={(e)=>setName(e.target.value)} />
      <button onClick={changeName} >change name </button>
      <button onClick={handleClick}>{isClick?'red':'black'}</button>
    </div>
  )
}

export default Contextchild
