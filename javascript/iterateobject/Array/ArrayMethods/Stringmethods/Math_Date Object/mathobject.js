// Math Objects

// Math.abs(x) - It gives absolute value of the value

console.log(Math.abs(0));
console.log(Math.abs(-10));

// Math.sign(x) - It denotes a sign of the value

console.log(Math.sign(-10));
console.log(Math.sign(0));
console.log(Math.sign(10));

// Math.sqrt(x) - it gives a square root of the value

console.log(Math.sqrt(25));

// Math.cbrt(x) - it gives a cube root of the value

console.log(Math.cbrt(125));

// Math.pow(base, exponent) - it calculate a power of value

console.log(Math.pow(6,3));

// Math.min(. . .values) - it gives a minimum value

let arr = [1,2,3,4,5]
console.log(Math.min(...arr, 10, 15, 5, -1, 0 ));

// Math.max(. . .values) - it gives a maximum value

console.log(Math.max(...arr, 100, 30));

// Math.random(x) - it gives a random value with decimals

let randomNum = Math.random()*100
console.log(randomNum.toFixed(5));

// Math.ceil(x) - it returns a value of upper value like 2.1 => 3

console.log(Math.ceil(2.1));

// Math.floor(x) - it return a value of lower value

console.log(Math.floor(2.99));

// Math.round(x) - it gives rounded value 

console.log(Math.round(2.59)); // after 5 it return upper value
console.log(Math.round(2.49)); // up to 4 it return lower value

// Math.trunc(x) - it remove a decimal points

console.log(Math.trunc(12.999999));