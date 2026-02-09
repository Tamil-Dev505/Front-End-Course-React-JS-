//function normalFunction() {
//     console.log("This is a normal function.");
//}
//normalFunction(); // function call

// Self-invoking function (Immediately Invoked Function Expression - IIFE)
//(function(a, b) {
//    console.log("This is a self-invoking function.", a + b);
//})(10, 20); // function call

// closure example
function outerFunction(){
    let outerVariable = "I am from outer function";
    function innerFunction(){
        console.log(outerVariable); // accessing outer function variable
    }
    return innerFunction; // returning inner function
}
let inner = outerFunction(); // function call
inner(); // invoking the inner function to demonstrate closure