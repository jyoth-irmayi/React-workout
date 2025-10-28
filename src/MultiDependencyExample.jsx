import React, { useEffect, useState } from "react";

const MultiDependencyExample = () => {
 
    const [limit,setLimit]= useState(3)
    const [refresh,setRefresh] = useState(false)
    const [user,setUser] = useState([])
    useEffect(()=>{
        fetch(`https://jsonplaceholder.typicode.com/users?_limit=${limit}`)
        .then((res)=>res.json())
        .then((data)=>{
            setUser(data)
        })
    },[limit,refresh])
  return (
    <div style={{ padding: "20px" }}>
      <h2>Users (Limit: {limit})</h2>
        <button onClick={()=>setLimit(limit+1)}>increase limit</button>
        <button onClick={()=>setLimit(limit>1?limit-1:1)}>dercease limit</button>
        <button onClick={()=>setRefresh(!refresh)}>refresh</button>
      {user.map((users)=>(
        <li key={users.id}>{users.name}-{users.email}</li>
      ))}
    </div>
  );
};

export default MultiDependencyExample;
