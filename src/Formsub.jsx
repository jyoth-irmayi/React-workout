import React from 'react'

const Formsub = () => {
 function submitform(){
    alert('form submitted..!')
 }
  return (
    <div>
      <form onSubmit={submitform}>
      <input type='text' placeholder='type'/>

      <button type='submit'>submit</button>
      </form>
    </div>
  )
}

export default Formsub
