import React from 'react'

const Eventsdemo = (props) => {

    function click(){
        alert('button clicked',{})
    }

    function arrowclick(name){
        alert(`hellooo ${name}`)
    }

    function change(e){
        alert(e.target.value)
    }


  return (
    <div>

      <div>{props.children}</div>
      <input onChange={change}/>
      <div>

      <button onClick={click}>Click me</button>

      <button onClick={()=>arrowclick('jyothirmayi')}>ArrowClick</button>

      <button onClick={()=>alert('hellooo alll')}>clickarrow</button>
      
      </div>
    </div>
  )
}

export default Eventsdemo
