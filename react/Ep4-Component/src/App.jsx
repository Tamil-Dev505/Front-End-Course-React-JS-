import Header from "./components/Header"
import Footer from "./components/Footer"
import  Content  from "./components/Content"

function App() {
  
  let user = "Tamil"

  return (
    <>
      <Header user = {user} />
      <Content />
      <Footer user = "Arasan" />
    </>
  )
}

export default App
