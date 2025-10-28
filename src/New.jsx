import React from 'react'
import App from './App'
function New (props) {
    
  return (
    <div>
        <h1 style={{color:props.user.color,background:'lightgreen'}}>Heloo {props.user.name} your age is {props.user.age}</h1>
        <div>{props.children}</div>
    </div>
  )
}

export default New
