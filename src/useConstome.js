import React, { useEffect, useState } from 'react'

const useConstome = (url) => {
    const[data,setdata] = useState(null)
    const [loading,setLoading] = useState(true)
    useEffect(()=>{
        fetch(url)
        .then((res)=>res.json())
        .then((data)=>{
            setdata(data)
            setLoading(false)
        })
    },[url])
    return {data,loading}

}

export default useConstome
