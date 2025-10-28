import React from 'react'

const Reactmemo = React.memo(({count}) => {
    console.log('memo rendered')
    alert('this is memo page')
  return (
    <div>
      <h1>React memo example</h1>
      <h2>React count is :{count}</h2>
    </div>
  )
})

export default Reactmemo
