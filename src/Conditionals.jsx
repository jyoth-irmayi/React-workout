import React from 'react'

const Conditionals = (props) => {
    const newval = props.newval
    const is_val = true
    const val = true
    if (val){
        console.log('this is the message from user..!')
    }else{
        console.log('please loggedin..!')
    }
    return(
        <>
        <h1>user message</h1>
        {newval?<h1>ternary operator:this is the messsage from user</h1>:<h1>ternary operator:please loogedin..!</h1>}

        <div>
            {is_val&&<h2>logical operator:this is the message from user..!</h2>}
        </div>
        </>
    )
}

export default Conditionals
