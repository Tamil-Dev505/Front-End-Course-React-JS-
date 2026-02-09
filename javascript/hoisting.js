/*before code execution
var a = undefined
let b; in temporal dead zone
const c;  SyntaxError: Missing initializer in const declaration
function sample(){ } hoisted
let sample1;  in temporal dead zone
*/

//Actual Code Execution starts here

//variable declaration and hoisting
// Demonstrating variable hoisting in JavaScript
//var a;
//console.log(a); // Output: undefined

//var a = 10;
//console.log(a); // Output: 10

//let b;  //declaration is hoisted but not initialized
//console.log(b); // ReferenceError: Cannot access 'b' before initialization
//let b = 20;
//console.log(b); // Output: 20

//const c; // SyntaxError: Missing initializer in const declaration
//console.log(c); // ReferenceError: Cannot access 'c' before initialization
//const c = 30;
//console.log(c); // Output: 30

//function declaration and hoisting
//sample{} top-level function declaration is hoisted

//sample(); // Function is called

function sample(){
    console.log("Function is called");
}
//sample(); // Function is called
//sample1(); //
//let sample1 = function(){ // Function expression is not hoisted
    console.log("Function expression is called");
//} // Output: ReferenceError: Cannot access 'sample1' before initialization
//sample2();\


var sample1 = function(){ // Function expression is hoisted but not initialized
    console.log("Function expression with var is called");
} //output: TypeError: sample2 is not a function

sample1(); // Now it works