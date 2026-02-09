// Named Function 

// Function to print user details
//function add(uName){
//    console.log(uName + " named function");
//}
//add("Tamil"); // function call

// Anonymous Function assigned to a variable
//let multiply = function(num1, num2){
//    return num1 * num2; // return statement
//};
//let result = multiply(5, 10); // function call
//console.log("Multiplication Result is:", result); // using return value

// Arrow Function
//let divide = (num1, num2) => {
//    return num1 / num2; // return statement
//};
//let divisionResult = divide(20, 4); // function call
//console.log("Division Result is:", divisionResult); // using return value

//let Arrow = (a,b) =>{
//    console.log("Arrow Function Result is:", a + b);
//}
//Arrow(10,15); // function call

//let newfun = (name1) => `Name is: ${name1}`; // implicit return
//let info = newfun("Kumar"); // function call
//console.log(info); // using return value

//let greet = () => "Hello, World!"; // no parameters
//console.log(greet()); // function call and using return value

// higher-order function example

//function funcone(){  // higher-order function
//    console.log(" I am Tamil")
//}
//function func2(){  // callback function
//    console.log(" I am Kumar")
//}
//funcone(func2()); // function call

function add(callback, a,b){
    console.log( a + b);
    callback(50,30);

}
function subtract(num1, num2){
    console.log(num1 - num2)
}
add(subtract, 20, 40) // function call with callback function
