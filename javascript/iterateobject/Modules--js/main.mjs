//import { loginData as newperson } from "./loginpage.mjs";
//import  PersonData  from "./signuppage.mjs";
import {newdata, logininfo} from './loginpage.mjs'
import signupinfo from './signuppage.mjs'
function application(){
    //console.log(newperson);
    //console.log(PersonData);
    console.log(newdata);
    logininfo();
    signupinfo();
}
application()