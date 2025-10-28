import { useCallback, useMemo, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import New from './New'
import Eventsdemo from './Eventsdemo'
import Formsub from './Formsub'
import Conditionals from './Conditionals'
import ConditionalRendering from './ConditionalRendering'
import Listcard from './Listcard'
import Usestatecounter from './Usestatecounter'
import Sideeffect from './Sideeffect'
import ProductList from "./ProductList";
import Demoproduct from './Demoproduct'
import MultiDependencyExample from './MultiDependencyExample'
import Refpractical from './Refpractical'
import Contextexamples from './Contextexamples'
import Contexts ,{userContext,UserProvider }from './Contexts'
import Reducerexample from './Reducerexample'
import ReducerandContext from './ReducerandContext'
import Reactmemo from './Reactmemo'
import Usememo from './Usememo'
import Usecallback from './Usecallback'
import Customhook from './Customhook'
function App() {

  const [theme,setTheme] = useState('black')
  const username = 'Jyothirmayi'
  const users = {name:'jo',age:22,color:'black'}
  const [count,setcount] = useState(0)
  const[val,setval] = useState('')

  const sum=useMemo(()=>{
    let total=0;
    for (let i=0;i<=10;i++){
      total+=i
    }
    return total*count
  },[count])

  const data = useMemo(()=>sum,[sum])

  const counts = useCallback(()=>{
    setcount(count+1)
  },[count])
  return (
    <>
      <div>
        <h1>User Details</h1>
        <New user = {users} >
          <p>
            This is the deails of the user
          </p>
          </New>
          <Eventsdemo names = 'rani'>
            <h1>click the button below...!</h1>
          </Eventsdemo>
          {/* <Formsub /> */}
          {/* <Conditionals newval = {false}/> */}
          {/* <ConditionalRendering is_render={false}/> */}
          {/* <Listcard/> */}
          {/* <Usestatecounter/> */}
          {/* <Sideeffect/> */}
          {/* <ProductList /> */}
          {/* <Demoproduct /> */}
          {/* <MultiDependencyExample /> */}
          {/* <Refpractical/> */}
          {/* <Contexts.Provider value={{theme,setTheme}}>
            <userContext.Provider value={username}>
            <Contextexamples />
            </userContext.Provider>
          </Contexts.Provider>
          <Reducerexample/> */}

          {/* <UserProvider>
            <ReducerandContext/>
          </UserProvider>
          <h1>App for React Memo</h1>
          <button onClick={()=>setcount(count+1)}>count react memo</button>
          <h2>{val}</h2>
          <input type='text' onChange={(e)=>setval(e.target.value)}/>
          <Reactmemo count={count} /> */}
        
        {/* //usememo practical */}
        {/* <button onClick={()=>setcount(count+1)}>use memo count</button>
        <h2>usememo count from parent {data}</h2>
          <Usememo data={data}/> */}


          {/* //useCallback practicals */}
          <h1>parent:{count}</h1>
          <button onClick={counts}>increment</button>
          <Usecallback onClick={counts} parentCount={count}/>

          {/* <Customhook /> */}
        </div>
    </>
  )
}

export default App
