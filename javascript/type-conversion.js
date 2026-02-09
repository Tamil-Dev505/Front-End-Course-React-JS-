// Type Conversion in JavaScript

// 1. Implicit Conversion
// let str = "45";
// let num = 100;
// console.log(str + num); // "45100"
// console.log(typeof (str + num)); // string
// console.log("hi"+ true); // "hitrue"
// console.log("hi"+ false); // "hifalse"
//console.log("5" + 10); // "510"
//console.log("hi" + undefined); // "hiundefined"
//console.log("hello" + null); // "hellonull"
//console.log("hi" + [1,2,3]); // "hi1,2,3"
//console.log("hi" + {} ); // "hi[object Object]"
//string + anything === anything + string

// number
//console.log( 10 + true); // 11
//console.log(10 + false); // 10 
// true = 1 , false = 0
//console.log(10 + null); // 10 + 0 = 10
//console.log(10 + undefined); // NaN - Not a Number
//console.log(10 + [1,2,3]); // 10 + "1,2,3" = "101,2,3"
//console.log(typeof(10 + [1,2,3])); // string
//console.log(10 + {}); // 10 + "[object Object]" = "10[object Object]"
//console.log(typeof(10 + {})); // string
// boolean
console.log(10 + true); // 11
console.log(true + undefined); // NaN
console.log(true + null); // 1

console.log( 10 == '10'); // true

console.log( 10 - '5'); // 5
console.log( 10 - "abc"); // NaN
console.log( 10 - ''); // 10 - 0 = 10

console.log( '5' * '2'); // 10

// Explicit conversion - String(), Number(), Boolean()

console.log(100 + Number('50')); // 150
console.log(Number( " " )); // 0
console.log(Number( "abc" )); // NaN
console.log(Number( true )); // 1
console.log(Number( false )); // 0
console.log(Number( null )); // 0
console.log(Number( undefined )); // NaN
console.log(Number( [1,2,3] )); // NaN
console.log(Number( [] )); // 0
console.log(Number( {} )); // NaN

console.log( Boolean("") ); // false
console.log( Boolean("123") ); // true
console.log( Boolean(0) ); // false
console.log( Boolean(123) ); // true
console.log( Boolean(null) ); // false
console.log( Boolean(undefined) ); // false
console.log( Boolean([]) ); // true 
console.log( Boolean([1,2,3]) ); // true
console.log( Boolean({}) ); // true
console.log( Boolean(NaN) ); // false
console.log( Boolean(Infinity)); // true
console.log( Boolean(-Infinity)); // true

console.log( String(100) );