import React, { createContext, useReducer } from 'react'

  
const Contexts = createContext()
const userContext = createContext()
const users = {name:'jyothi',age:22,color:'red'}

function userReducer(state,action){
    switch(action.type){
        case 'change':
            return {...state,name:action.payload}
        case 'changecolor':
            return {...state,color:action.payload}
        case'increase':
            return {...state,age:state.age+1}
        case 'decrease':
            return {...state,age:state.age-1}
        default:
            return state
    }
}
export const UserProvider = ({children})=>{
    const [state,dispatch] = useReducer(userReducer,users)


return(
    <userContext.Provider value={{state,dispatch}}>
        {children}
    </userContext.Provider>
)
}

export default Contexts
export {userContext}
