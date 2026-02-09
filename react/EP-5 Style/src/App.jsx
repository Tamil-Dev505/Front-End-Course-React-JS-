import Header from "./components/Header"
import Footer from "./components/Footer"
import  Content  from "./components/Content"
import { createContext, useState } from "react"

export let userContext = createContext() // Create a context by using context API

// Common Data 
function App() {
  let[user, setUser] = useState({
    uName : "Tamil", 
    age : 21, 
    email : "abc@gmail.com"
  })

  
  // console.log(userContext);
  
  // Context API - Provider, Consumer
  return (
    // Parent Component providing data to child component
    <userContext.Provider value={ {user} }>  
    <div className="App">
      <Header />
      <Content user = {user}/>
      <Footer  />
    </div>
    </userContext.Provider>
    
  )
}

export default App
