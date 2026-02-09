// operators

// 1.Arithmetic operators

//console.log(5 + 3) // addition
//console.log(5 - 3) // subtraction
//console.log(5 * 3) // multiplication
//console.log(20 / 2) // division or quotient ==> 10
//console.log(20 % 3) // modulus or remainder ==> 2
//console.log(5 ** 3) // exponentiation ==> 125

// increment and decrement operators
let num = 10

num = num + 5 // 10 + 1 == 11
console.log(num);


 //increment( ++ ) operator 
//let num = 15;num++; // post increment ==> num = num + 1 == 16
++num; // pre increment ==> num = 16 + 1 == 17
console.log(num);


// decrement( -- ) operator

//let num1 = 20; // initial value
//num1--; // post decrement ==> num1 = num1 - 1 == 19
//--num1; // pre decrement ==> num1 = 19 - 1 == 18
//console.log(num1);

// post increment

/*
    1.substitute
    2.increment
    3.operation
    4.assignment
*/
//let num = 20; // 22
//let num1 = num++; 

// num1 = 20++
// num1 = 20
// num = 21
//num1 = 41

//let num1 = num++ + num++
// num1 = 20 + 21++

//console.log(num, num1); // (22, 41)

// pre increment

/*
    1.substitute with incremented value
    2.operation
    3.assignment
*/

let newnum = 40; // 42
//let newnum1 = ++newnum;
// newnum1 = ++40 = 1 + 40 = 41

let newnum2 = ++newnum + ++newnum
// newnum2 = 41 + 42
// newnum2 = 83
//console.log(newnum, newnum1); // (42, 41)
//console.log(newnum, newnum2); // (42, 83)

// predecrement & postdecrement

let num4 = 10; // 8
//let num5 = num4-- + --num4;
// num5 = 10 + 8
// num5 = 18

//let num6 = --num4 + num4--;
// num6 = 9 + 9
// num6 = 18
//console.log(num4, num6); // (8, 18)

// 2.Assignment operators

//addition assignment

let age1 = 20;
let additional = 100
// age1 = age1 + 20; // 40
//age1 += 20; 
//age1 += additional; // age1 = age1 + additional
// age1 = 40 + 100
// age1 = 140
//console.log(age1);

//subtraction assignment

let age2 = 50;
//age2 -= 20; // age2 = age2 - 20
// age2 = 50 - 20
// age2 = 30
//console.log(age2);

// multiplication assignment

//let age3 = 10;
//age3 *= 2; // age3 = age3 * 2
// age3 = 10 * 2
// age3 = 20
//console.log(age3);

// division assignment

//let age4 = 100;
//age4 /= 2; // age4 = age4 / 2
// age4 = 100 / 2
// age4 = 50
//console.log(age4);

// modulus assignment

//let age5 = 29;
//age5 %= 5; // age5 = age5 % 5
// age5 = 29 % 5
// age5 = 4
//console.log(age5);

// exponentiation assignment

//let age6 = 3;
//age6 **= 2; // age6 = age6 ** 2
// age6 = 3 ** 2
// age6 = 9
//console.log(age6);

// 3.Comparison operators or relational operators

//console.log(20 < 20);// less than
//console.log(21 <= 20);// less than or equal to

//console.log(40 > 40);// greater than
//console.log(40 >= 39);// greater than or equal to

//console.log(10 == 10); // equal to
//console.log(10 == '10'); // equal to
//console.log(10 === '10'); // strictly equal to
//console.log(10 != 20); // not equal to
//console.log(10 !== '10'); // strictly not equal to
//console.log(10 !== 50); // strictly not equal to

// 4.Logical operators

// logical AND (&&) operator
// true && true = true
// true && false = false
// false && true = false
// false && false = false

//let age = 18;

//console.log(age >= 18 && age <= 30); // true && true = true
//age = 35
//console.log(age >= 18 && age <= 30); // true && false = false
//age = 15
//console.log(age >= 18 && age <= 30); // false && true = false // short circuit evaluation
//age = 10
//console.log(age >= 18 && age <= 30); // false && false = false

//let idproof = "Aadhaar"

//console.log( idproof == "Aadhaar" && idproof == "Passport"); // false && false = false

// logical OR (||) operator
// true || true = true
// true || false = true
// false || true = true
// false || false = false

//let pwd_input = 123456;
//console.log(pwd_input === 123456 || pwd_input === 654321); // true || false = true
//pwd_input = 654321;
//console.log(pwd_input === 123456 || pwd_input === 654321); // false || true = true
//pwd_input = 111111;
//console.log(pwd_input === 123456 || pwd_input === 654321); // false || false = false
//pwd_input = 123456;
//console.log(pwd_input === 123456 || pwd_input === 123456 ); // true || true = true
//pwd_input = 654321;
//username = "admin";
//console.log(pwd_input === 638292 || username === "arasan" ); // false || false = false


// logical NOT (!) operator

console.log(!(10 > 4)); // !(true) = false
console.log(!false); // !(false) = true
console.log(!(10 < 4)); // !(false) = true
console.log(!true); // !(true) = false