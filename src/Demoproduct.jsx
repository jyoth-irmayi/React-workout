import React, { useEffect, useState } from 'react'
import Usestatecounter from './Usestatecounter'

const Demoproduct = () => {
    const [data,setData] = useState([])
    const [loading,setLoading] = useState(true)
    const [search,setSearch] = useState('')
    const [searchedval,setSearchedval] = useState([])
    const [issearch,isSetsearch] = useState(false)

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=>response.json())
        .then((data)=>{
            setData(data)
            setLoading(false)
        })
    },[])

    if(loading){
        return <h1>Loading...!</h1>
    }

    function searching(){
        if(search.trim()===''){
            isSetsearch(true)
            setSearchedval([])
            return
        }
        const filtered = data.filter((item)=>item.username.toLowerCase().includes(search.toLowerCase()))
        setSearchedval(filtered)
        isSetsearch(true)
    }
  return (
    <div>
      <input type='text' placeholder='Search anything here' onChange={(e)=>setSearch(e.target.value)}/>
      <button onClick={searching}>Search</button>
    {issearch ? (
    searchedval.length > 0 ? (
        searchedval.map((item) => (
        <div key={item.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px", borderRadius: "10px" }}>
            <h1>{item.username}</h1>
            <h2>{item.email}</h2>
            <h3>{item.address.city}</h3>
        </div>
        ))
    ) : (
        <h1>No item here</h1>
    )
    ) : (
    data.map((item) => (
        <div key={item.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px", borderRadius: "10px" }}>
        <h1>{item.username}</h1>
        <h2>{item.email}</h2>
        <h3>{item.address.city}</h3>
        </div>
    ))
    )}
        </div>
    )
    }

export default Demoproduct
