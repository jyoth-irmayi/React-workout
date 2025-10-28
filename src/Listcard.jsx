import React from 'react'
import Listss from './Listss'

const Listcard = () => {
    const users = [
      {name:'abin',age:20,place:'kottayam'},
      {name:'jini',age:26,place:'trivandrum'},
      {name:'dev',age:23,place:'ernakulam'}
    ]
  return (
    <div>
      {users.map((user,index)=>(
        <Listss key={index} name={user.name} age={user.age} place={user.place}/>
      ))}
    </div>
  )
}

export default Listcard
