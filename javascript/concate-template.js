let str = "Hello";
let str1 = "john"; // "Hello, john! Welcome to the platform."
let result = str + ", " + str1 + "! Welcome to the platform."; // concatenation
console.log(result);
// template literals
let resultTemplate = `Tamil. ${str1}! Welcome to the platform.`; // using backticks ` `
// string interpolation
let newStr1 = `${ resultTemplate} is a great person.`;
console.log(resultTemplate);
console.log(newStr1);

let num = 5
let first = 1

console.log(num + "*" + first + "=" + (num * first)); 
console.log(`${num} * ${first} = ${num * first}`);

// multi-line strings
let multiLineStr = `This is a string
that spans multiple
lines.`;
console.log(multiLineStr);