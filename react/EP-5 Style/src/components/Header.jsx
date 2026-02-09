import { useContext } from "react"
import { userContext } from "../App"

function Header(props){

    //console.log(props);

    let {user : {uName}} =  useContext(userContext)
    
    return (
        <header>
            <h1>To do List </h1>
            <p style={ {backgroundColor:"black", 
                width: "30px", 
                height:"30px",
                textAlign:"center",
                borderRadius:"50%"
            } }
                
                >
                    {" "}
                    {uName.slice(0,1)} </p>
        </header>
    )
}

export default Header