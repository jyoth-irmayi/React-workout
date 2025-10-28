import React, { useRef, useState,useEffect   } from 'react'

const Refpractical = () => {

  const input = useRef(null)

    function inputref(){
        input.current.focus()
    
    }
  useEffect(()=>{
      input.current.focus()
  },[])
    

    //count the number of renders
    const[count,setCount] = useState(0)
    const renderCount = useRef(0)
    function handleclick(){
        setCount(count+1)
        renderCount.current=renderCount.current+1
    }

    //store preious value

    const [ncount,setNcount] = useState(0)
    const prevcount = useRef(0)
    const countval=()=>{
      setNcount(ncount+1)
    }

    useEffect(()=>{
      prevcount.current = ncount
    },[ncount])

  return (
    <div>
      <h1>input box automatically focus cursor</h1>
      <button onClick={inputref}>click</button>
      <input type='text' placeholder='type something..' ref={input}/>

      <h1>Count renders using ref</h1>
      <h3>render count:{renderCount.current}</h3>
      <h3>count:{count}</h3>
      <button onClick={handleclick}>count</button>

      <h4>previous count:{prevcount.current}</h4>
      <h4>count:{ncount}</h4>
      <button onClick={countval}>count prev</button>
    </div>
  )
}

export default Refpractical
