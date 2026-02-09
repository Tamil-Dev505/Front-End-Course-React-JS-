let newpromise = new Promise((fullfilled, Failure)=>{
    let dataRecieved = false;
    if(dataRecieved){
        fullfilled("Data fetched successfully")
    }
    else{
        //Failure("Data Not found")
        throw new Error("Search proper data")
    }
})
//newpromise.then(message => console.log(message));

async function executepromise(){
    try{
    let message = await newpromise

    let newmessage = await newpromise

    console.log(message);
    console.log(`Next message: ${newmessage}`);
    
}
catch(error){
    console.log(error.message);
    
}
finally{
    console.log("End");
    
}
}

executepromise();


console.log("last");
