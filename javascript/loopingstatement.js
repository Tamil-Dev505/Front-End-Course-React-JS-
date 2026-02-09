// For loop // start stop iteration
/* for (initialization; condition; increment/decrement/counter) { // code to be executed in each iteration
}
*/
/*
for (let i = 1; i <= 5; i++) {
    console.log("Iteration number: " + i);
} 
*/

//for( let i = 1; i<=10; i++){ // i = i+1 = 1 + 1 = 2
//    console.log(i);
//}
//for( let i = 1; i<=10; i++){
//if(i%2 === 0){
//    console.log(i);
//} 
//if(i%2 !== 0){
//    console.log(i);
//}
//}

// while loop - define the condition first
/* 
while (condition) {
    statement(s);
    counter;
    // code to be executed as long as condition is true
}
*/
//let val = 10;
//while (val >= 1) {
//    console.log( val);
//    val--;
//} 
//let num = 1234;
//let sum = 0;
// extract each digit and add to sum
// 1 + 2 + 3 + 4 = 10
//while(num > 0){
//    let digit = num % 10; // extract the last digit // 1234 % 10 = 4
//    num = parseInt(num/10); // remove the last digit // 1234 / 10 = 123.4
//    sum += digit; // sum = sum + digit
//}
//console.log("Sum of digits: " + sum);
// 1234 => 4 => 123 sum = 0 + 4 = 4
// 123 => 3 => 12 sum = 4 + 3 = 7
// 12 => 2 => 1 sum = 7 + 2 = 9
// 1 => 1 => 0 sum = 9 + 1 = 10
// num = 0 => exit loop

// do-while loop // execute first then check condition
/*
do {
    // code to be executed
} while (condition);
*/
//let num = 21; // condition is false at the beginning
//do {
//    console.log( num);
//    num++;
//} while (num <= 20); // condition is false at the beginning so loop will execute only once

// break statement // exit loop // terminate the loop

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {  // even number
        if (i === 10) {
            break; // exit the loop when i is 10
        }
        console.log(i);
    }
}
// continue statement // skip the current iteration and move to next iteration

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {  // even number
        if (i === 10) {
            continue; // skip the current iteration when i is 10
        }
        console.log(i);
    }
}