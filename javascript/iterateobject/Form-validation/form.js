
document.getElementById("form-validate").addEventListener('submit', function(event){
    console.log(event.target);
    event.preventDefault();  // to avoid reload
    
    let username = document.getElementById("username").value.trim()
    let email = document.getElementById("email").value.trim()
    let password = document.getElementById("password").value.trim()
    let confirmpassword = document.getElementById("confirmpassword").value.trim()

    let UnameError = document.getElementById("Uname-error")
    let emailError = document.getElementById("email-error")
    let passError = document.getElementById("password-error")
    let cpassError = document.getElementById("cPassword-error")

    let isvalid = true;
    
    //Tamil Arasan
    //abc@gmail.com
    let uNamePattern = /^[A-Za-z]+ [A-Za-z0-9]+$/  // Using Regular expression to validating the name pattern
    let emailPattern = /^[a-z0-9]+@[a-z]{4,}\.[a-z]{2,}$/ //  Using Regular expression to validating the email pattern


    if(username === ""){
        UnameError.innerText = "*Name is required"
        isvalid = false;
    }
    else if(! uNamePattern.test(username)){
        UnameError.innerText = "Enter Your Fullname"
        isvalid = false;
    }
    else if(uNamePattern.test(username)){
        UnameError.innerText = "";
        isvalid = true;
    }
    if(email === ""){
        emailError.innerText = "*email is required"
        isvalid = false;
    }
    else if(! emailPattern.test(email)){
        emailError.innerText = "Enter a valid Email"
        isvalid = false;
    }
    else if(emailPattern.test(email)){
        emailError.innerText = "";
        isvalid = true;
    }
    if(password === ""){
        passError.innerText = "*password is required"
        isvalid = false;
    }
    else if(password.length < 3 || password.length > 10){
        passError.innerText = "Enter a password char between 3 to 10"
        isvalid = false;
    }
    else if(password.length > 3 || password.length < 8){
        passError.innerText = ""
        isvalid = true;
    }
    
    if(confirmpassword === ""){
        cpassError.innerText = "*Confirm Your password"
        isvalid = false;
    } 
    else if(confirmpassword !== password){
        cpassError.innerText = "Password Not Match"
        isvalid = false;
    }
    else if(confirmpassword === password){
        cpassError.innerText = ""
        isvalid = true;
    }

    if(isvalid){
        alert(`Hi ${username}, Welcome to our Website`)
        console.log(username,email,password);
        
    }


})

