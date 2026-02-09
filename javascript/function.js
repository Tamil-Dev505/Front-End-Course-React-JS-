//function.js
// Function to print user details//object
//let person1 = {
//    Name1: "John",
//    age : 30,
//    city: "New York" // declaration of object
//};

//let employeeid = "mkkn456"; // variable declaration
//let newid = employeeid || "UQI123" // declaration of variable to assign default value
//console.log("Employee ID is:",newid); // using logical OR to assign default value


//function printusername (uName="raja", uAge=20, uCity = "Vellore") { //function parameters    // default parameters - used when no arguments are passed
    //console.log("Hello Everyone!",person1.Name1, person1.age, person1.city); // accessing object properties
    //if (uAge < 40){
    //console.log(`Hii ${uName},Your age is ${uAge},from ${uCity}`); //template literals
//    }
//}
//printusername("Tamil",40,"Chennai");//function call with arguments
//printusername("Kumar",27,"Bangalore");    // multiple function calls
//printusername("Ajay",29,"Mumbai");
//printusername(undefined,undefined,"Madurai"); //function call with some arguments as undefined to use default values
//printusername(); //function call without arguments to use default values

// return Type Function
function findRectArea(length, width){
    let a = 10;
    let b = 11;
    if (a === b){
        return length * width; // return statement - returns the area of square - conditional   
    }
    else {
        return 0;
    }

}
let area = findRectArea(5,10); // function call and storing return value in variable
console.log(findRectArea(5,10), area); // function call

function cubic(num){
    console.log(num**3);
    return num*3; // return statement - returns triple of the number
}
let cubicResult = cubic(4); // function call without return value usage
console.log("Cubic Result is:", cubicResult); // using return value

// Non return Type Function -- does not return any value
function name1(){
    console.log("Non return type function");
    return 123; // return statement - but not used
}
//name1(); // function call

let noReturn = name1(); // function call and storing return value in variable
console.log("No return value:", noReturn); // using return value which is undefined