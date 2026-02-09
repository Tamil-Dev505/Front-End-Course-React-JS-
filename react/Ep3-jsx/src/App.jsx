
import './App.css'
import {Fragment} from 'react'

//function user(){
//  return "Tamil",456,true
//}

//console.log(user());

let author = "Tamil"

let isLogged = true;

function App() {
  // Props
  return (
    <Fragment key={1}>
      <h1 style={{backgroundColor:"red", color:'yellow'}}> React JSX</h1>
      <label htmlFor = "user">UserName:</label>
      <input id= "user" type="text"/>
      <p>{author}</p>
      {
        isLogged && <p>Welcome to our website</p>
      }
      {/*<button onClick={newfun}></button> */}
    </Fragment>,
    <>
      <h1>Next Episode - Component</h1>
    </>
    
  )
}

export default App
