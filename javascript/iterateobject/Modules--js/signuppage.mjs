// Default Export - only one module dat can send

let signupData ={
    uName:"Jhon",
    uEmail:"abc@gmail.com",
    uAge: 45
}

//export default signupData;

export default function signupinfo(){
    console.log(signupData);
    
}



