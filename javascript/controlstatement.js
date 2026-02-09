// if - statement
// The if statement executes a block of code if a specified condition is true.
/*
if (condition) {
    // code to be executed if condition is true
}
*/

//let age = 20;
//if (age >= 18) {
//    console.log("You are eligible to vote.");
//}

// if-else statement
// The if-else statement executes one block of code if a specified condition is true, 
// and another block of code if the condition is false. 

/*
if (condition) {
    // code to be executed if condition is true
} else {
    // code to be executed if condition is false
}
*/
//let userage = 16;
//if (userage >= 18) {
//    console.log("You are eligible to vote.");
//} else {
//    console.log("You are not eligible to vote.");
//}
//let pwd_input = false; // incorrect password
//let pwd_input = true; // correct password
//if(pwd_input){
//  console.log("Password is valid.");
//} else {
//    console.log("Password is incorrect.");
//}

// if-else if-else statement
// The if-else if-else statement executes different blocks of code based on multiple conditions.
/*
if (condition1) {
    // code to be executed if condition1 is true
} else if (condition2) {
    // code to be executed if condition2 is true
} else {
    // code to be executed if both condition1 and condition2 are false
}
*/

//let hour = 25;
// else if ladder
// Test conditions and display the corresponding time of day
//if (hour >= 1 && hour <= 6){
//    console.log("Early Morning");
//}
//else if (hour >=7 && hour <= 12){
//    console.log("Morning");
//}
//else if (hour >=13 && hour <= 18){
//    console.log("Nonn");
//}
//else if (hour >=19 && hour <= 24){
//    console.log("night");
//}
//else {
//    console.log("It's not valid hour");
//}

//let marks = 85;
//if (marks >= 90 && marks <= 100){
//    console.log("Grade A");
//}
//else if (marks >= 75 && marks < 90){
//    console.log("Grade B");
//}
//else if (marks >= 50 && marks < 75){
//    console.log("Grade C");
//} else {
//    console.log("Fail");    
//}

// switch statement
// The switch statement is used to perform different actions based on different conditions.
/* 
switch (expression) {
    case value1:
        // code to be executed if expression === value1
        break;
    case value2:
        // code to be executed if expression === value2
        break;
    ...
    default:
        // code to be executed if expression doesn't match any case
}
*/

//let trafficLight = "yellow";
//switch (trafficLight) {
  //  case "red":
//        console.log("Stop");
//        break;
//    case "yellow":
//        console.log("Get Ready");
//        break;
//    case "green":
//        console.log("Go");
//        break;
//    default:
//        console.log("Pay Fine");
//}

// Example of switch statement with multiple cases leading to the same outcome
// fallthrough example
//let day = "Saturday";
//switch (day) {
//    case "Monday":
//        console.log("Today is Monday");
//        break;
//    case "Tuesday":
//        console.log("Today is Tuesday");
//        break;
//    case "Wednesday":
//        console.log("Today is Wednesday");
//        break;
//    case "Friday":
//        console.log("Weekend is coming");
//        break;
//    case "Saturday": // fallthrough example
//    case "Sunday":
//        console.log("It's Weekend");
//        break;
//    default:
//        console.log("It's a weekday");
//}

// Nested if statement
// A nested if statement is an if statement that is contained within another if statement.
/*
if (condition1) {
    // code to be executed if condition1 is true
    if (condition2) {
        // code to be executed if condition2 is true
    }
}
*/
//let age = 18;
//let height = 150;
//let weight = 45;

//if (age >= 18) {
//    if (height >= 150) {

//        if (weight >= 45) {
//            console.log("You are eligible for the job.");
//        } else {
//            console.log("You must weigh at least 45 kg.");
//        }
//    } else {
//        console.log("You must be at least 150 cm tall.");
//    }
//} else {
//    console.log("You must be at least 18 years old.");
//}
// Ternary operator
// The ternary operator is a shorthand way of writing an if-else statement.
/*
condition ? expression1 : expression2
*/
let pwd_input = true; // correct password
pwd_input ? console.log("Password is valid.") : console.log("Password is incorrect.");