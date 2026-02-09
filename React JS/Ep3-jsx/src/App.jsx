
import {Fragment} from 'react';
import './App.css'

//function user(){
//  return "Tamil",789,true
  
//}
//console.log(user());

let author = "Tamil"

let isLogged = true;
function App() {

  return (
    <Fragment>
      <h1 style={ {backgroundColor: "red", color: "yellow"} }>React JSX</h1>
      <label htmlFor="user">User Name:</label>
      <input id="user" type = "text"/>
      <p>{ author }</p>
      {
        isLogged && <p>Welcome to Our Website</p>
      }
      {/* <button onClick={newfun}></button> */}

    </Fragment>,
    <>
    <h1>Next Episode - Component</h1>
    </>
  );
}

export default App
