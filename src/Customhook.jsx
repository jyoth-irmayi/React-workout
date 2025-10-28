import React from 'react'
import useConstome from './useConstome'
const Customhook = () => {
    const {data,loading}=useConstome("https://jsonplaceholder.typicode.com/users")
    if(loading){
        return <h1>loading...!</h1>
    }
  return (
    <div>
      <ul>
        {data.map(user=>(
            <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default Customhook
