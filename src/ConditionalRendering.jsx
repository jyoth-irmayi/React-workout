import React from 'react'
import Conditionals from './Conditionals'
import Conditionalnew from './Conditionalnew'

const ConditionalRendering = (props) => {
    const is_render = props.is_render
    if(is_render){
        return <Conditionals newval = {false}/>
    }else{
        return <Conditionalnew/>
    }
}

export default ConditionalRendering
