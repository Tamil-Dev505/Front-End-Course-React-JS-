function f1(){
    console.log("First");
}
function f2(){
    console.log("Second");
}
function f3(){
    console.log("Third");
}

f1(); // Synchronous
f2();  
//setTimeout(f2, 2000);  // Asynchronous Method
f3();


// Event loop -->
// call back queue - two parts

// Micro Task queue - First priority
      //Promise

// Macro Task queue - Second Priority
      // Settimeout
      // setinterval