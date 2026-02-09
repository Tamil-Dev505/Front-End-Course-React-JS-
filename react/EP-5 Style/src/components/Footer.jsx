
import React from "react";
import {userContext} from '../App'


class Footer extends React.Component{
    render(){

        //console.log(this.props);  

        let date = new Date()
        
        return(
            <footer>
                <h2> Footer </h2>
                
                <userContext.Consumer>
                    
                    { // Consumer Context consuming Data
                        ({user})=>{
                            return(
                                <h1>{user.uName} - {date.getFullYear()}</h1>
                            )
                        }
                    }
                </userContext.Consumer>
            </footer>
        )
    }
}

export default Footer;