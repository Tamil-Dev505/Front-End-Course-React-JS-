// promise - it using chain method then - resolve, catch - reject, finally - end

let newpromise = new Promise( (resolve, reject)=>{

    let dataRecieved = true;

    if(dataRecieved){
        resolve("Data Recieved")
    }
    else{
        reject("Data not recieved")
    }

})
newpromise.then((message)=> {
    console.log("Success: " + message);
    return "Next Success" + message
})
.then((nextmessage)=>{console.log(nextmessage)})
.catch((error) => {
    console.log("Failure:" + error);
})
.finally(()=>{
    console.log("End");
})

// Call back Hell using nested method

//function fetchprofile(Succescallback,errorcallback){
//    let dataRecieved = true;

//    if(dataRecieved){
//        Succescallback("Data recieved")
//    }
//    else{
//        errorcallback("Data Not recieved")
//    }
//}
//fetchprofile( 
//    (message)=>{
//        console.log(message);

//        fetchprofile( 
//            (nextmessage)=>{
//                console.log("Next message:" + nextmessage)
//            },
//            (nexterror)=>{
//                console.log("Next message:" + nexterror);
//            }
//        )
//    }, 
//    (error)=> {
//        console.log(error);
//    } 
//)