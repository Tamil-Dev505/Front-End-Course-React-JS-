import React, { use } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Login = () => {

    let newuser = useParams();
    let navigate = useNavigate();

    let handleNavigate = () => {
        navigate("/");
    }
    

    
    return (
        <div style={{textAlign:"center"}}>
            Login- {newuser.newuser}
            <br />
            <form style={{display:"flex", flexDirection:"column", width:"200px", margin:"auto"}}>
                <label>Username:</label>
                <input type="text" name="username" />
                <br />
                <label>Password:</label>
                <input type="password" name="password" />
                <br />
                <input style={{margin:"10px", color:"white", backgroundColor:"black"}} type="submit" value="Login" />
            </form>

            <button style={{margin:"10px", color:"white", backgroundColor:"black"}} onClick={handleNavigate}>Move to Home</button>
        </div>

    )
}

export default Login;

