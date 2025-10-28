import React, { useContext, useState } from 'react'
import Contexts, { userContext } from './Contexts'
import Contextchild from './Contextchild'

const Contextexamples = () => {
    const {theme:themes,setTheme:setThemes} = useContext(Contexts)
    const username = useContext(userContext)
    const[color,setColor] = useState(themes)
    const[isclick,setIsclick] = useState(true)
    const clickhandle=()=>{
        if(isclick){
            setColor('red')
        }else{
            setColor('black')
        }
        setIsclick(!isclick)
    }
  return (
    <div>
      <h1>Helloo we are practicing useContext</h1>
      <h2 style={{color:color}}>This is the child component named {username}</h2>
      <button onClick={clickhandle}>Red</button>
      <Contextchild/>
    </div>
  )
}

export default Contextexamples
