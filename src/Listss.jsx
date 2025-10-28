import React from 'react'

const Listss = (prop) => {

    const name = ['jyothi','rani','lallu']
  
  return (
    <div>
        <h1>Users</h1>
        <div>
          {name.length>0?(<ul>{name.map((n,index)=>(
                <li key={index}>{n}-{index}</li>
            ))}</ul>):<h1>no name found</h1>}
           
        </div>
        <li>{prop.name}</li>
        <li>{prop.age}</li>
        <li>{prop.place}</li>
    </div>
  )
}

export default Listss
