import React, { act, useEffect, useState } from 'react'

const Sideeffect = () => {

    const [count,setCount] = useState(0)
    const [clicks,setClicks] = useState(false)
    const [color,setColor] = useState('')

    const [ncount,setNcount] = useState(0)
    const [activate,setActive] = useState(false)
    useEffect(()=>{
        let interval ;
        if (clicks){
            interval=setInterval(() => {
                setCount(prevcount=>prevcount+1)
            }, 1000);
            console.log('useeffect activated..!')
        }
        return () => clearInterval(interval);
    },[clicks])

    useEffect(()=>{
        let ninterval
        if(activate){
            ninterval = setInterval(()=>{
                setNcount(ncount=>{
                    if(ncount<10){
                        document.title = `count is ${ncount}`
                        return ncount+1
                    }else{
                        clearInterval(ninterval)
                        return ncount
                    }
                })
            },1000)
        }
        return () => clearInterval(ninterval); 
    },[activate])

    const [inputColor,setInputcolor] = useState('')
    const [inputbutton,setInputbutton] = useState()
    useEffect(()=>{
        console.log(`color typed is ${inputbutton}`)
    },[inputbutton])

    const [ocount,setOcount] = useState(0)
    const [mcount, setMcount] = useState(0);

    useEffect(()=>{
        setMcount(ocount*2)
    },[ocount])
  return (
    <div>
      <h1 style={{color:color}}>Count is: {count}</h1>
      <button onClick={()=>setClicks(!clicks)}>{clicks?'stop':'start'}</button>
      <button onClick={()=>setColor('blue')}>Blue</button>
      <button onClick={()=>setColor('green')}>Green</button>
      <h2>increment until 10</h2>
      <h3>{ncount}</h3>
      <button onClick={()=>setActive(!activate)}>click</button>
      <input type='text' placeholder='type a color' onChange={(e)=>setInputcolor(e.target.value)}/>
      <button onClick={()=>setInputbutton(inputColor)}>click here</button>

      <h1>Another counters</h1>
      <h2>first count:{ocount}</h2>
      <h2>second useeffect count:{mcount}</h2>
      <button onClick={()=>setOcount(ocount+1)}>Count</button>
    </div>
  )
}

export default Sideeffect
