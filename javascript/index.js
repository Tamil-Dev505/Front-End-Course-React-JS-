let uName = "ECMAScript"
console.log(uName)


let lastName = "Javascript"
let Lname = "Python"

console.log( lastName );
console.log( Lname );

let $lname = "Single Page application"

let _lname = "Multi Page application"
// let 1name = "Full Stack development" // numeric value not allowed at the beginning
let lname1 = "abc"
console.log($lname,  _lname, lname1);


//camel case
//pascal case
//under case

let newemployeedid = 10;

let newEmployeeid = 10 // camel case
let NewEmployeeid = 10  // pascal case
let New_Employee_id = 10 // under case
let new_Employee_id = 10 // under case

// var keyword
// var age = 20; // Declaration and Initialization

var age; // Declaration
age = 40 // Initialization or assign
var age = 70; // Redeclaration and Reinitialization
age = "Eighty" // Reinitialization or reassign
console.log(age);

// let keyword
// let newage = 30; // Declaration and Initialization
let newage;
newage = 50
// let newage = 60; // Redeclaration not allowed
newage = 80 // Reinitialization or reassign
console.log(newage);

// const keyword
// const employeeName; // Declaration not allowed
// employeeName = "John Doe" // Initialization or assign not allowed
// const employeeName = "John Doe"; // Declaration and Initialization
const employeeName = "John Doe";

const employeeName1 = "Jane Smith"; // Declaration and Initialization
// employeeName1 = "Alice Johnson"; // Reinitialization or reassign not allowed
// const employeeName1 = "Bob Brown"; // Redeclaration not allowed
console.log(employeeName1);

// printing statement

// alert("Welcome to Javascript") // to show alert message

//document.writeln("Welcome to Javascript") // to print in the document
//document.writeln(newage)
//document.write("Welcome to Javascript") // to print in the document
//document.writeln(newage)

//confirm( "Are you sure you want to proceed?" ); // to show confirm message
//let userResponse = prompt("Please enter your name: "); // to take input from user
//console.log("User's name is: " + userResponse); // to take input from user and print in console 
//console methods
//let userage; 
//userage = 25;
//console.error(userage); // to print error message
//console.warn(userage); // to print warning message
//console.info(userage); // to print info message
//console.log(userage); // to print log message
//console.table({userage}); // to print table message
//console.clear(); // to clear console

//data types
// primitive data types
// 1.Number

var num = 120;
var num = 12.33;

console.log(num)

// 2.String

let username = "John Doe"
username = 'John Doe is a developer'
username = `John Doe is a  js developer`
console.log(username)

// 3.Boolean

let isRaining = true
isRaining = false
console.log(isRaining)

// 4.Undefined value

let novalue = undefined
console.log(novalue)

// 5.Null value

let emptyvalue = null
console.log(emptyvalue)

// 6.BigInt

let biginteger =  BigInt(1234567890123456789012345678901234567890)
console.log(biginteger)
console.log(typeof(biginteger))

// 7.Symbol

let sym = Symbol("This is a symbol")
console.log(sym)
console.log(typeof(sym))

// single line comment 

/* 
multi line comment
js
react js
*/

// Non primitive data types or reference data types

// 1.Array

let multipleusers = [ "John", "Jane", "Doe","Tamil" ]
// index value          0        1       2      3
console.log(multipleusers);
console.log(multipleusers[2], multipleusers[3]); // to access specific value
console.log(typeof(multipleusers));
console.log(multipleusers.length); // to know the length of array
console.log(multipleusers.length - 1); // to know the last index of array
console.log(multipleusers[multipleusers.length - 1]); // to access last value of array

// 2.Object
// key : value pair
let vehicle = { vehicleType : "Four Wheeler", Brand: "BMW", Price: 300000, Fueltype: "Petrol" }
//               key         value
console.log(vehicle);
console.log(vehicle.vehicleType, vehicle.Brand);
console.log(typeof(vehicle));
console.log(Object.keys(vehicle));
console.log(Object.values(vehicle));
