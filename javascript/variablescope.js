// function scope example
//function outerfunction() {
//    if (true) {
//        var functionScoped = "I am function scoped"; // 'var' is function scoped
//}
//console.log(functionScoped); // Accessible here

//}
//outerfunction();

// block scope example
//function blockScopeExample() {
//    let blockScoped = "I am block scoped"; // 'let' is block scoped // block starts here // nested block access 
//    if (true) {
//        const constantScoped = "I am also block scoped"; // 'const' is block scoped
//        console.log(blockScoped); // Accessible here
//        console.log(constantScoped); // Accessible here
//    } // end of block

    //console.log(blockScoped); // Uncaught ReferenceError: blockScoped is not defined
    //console.log(constantScoped); // Uncaught ReferenceError: constantScoped is not defined
    // rule: Variables declared with 'let' and 'const' cannot be accessed outside the block they are defined in.
//}
    
//blockScopeExample();

// Global scope example
//var globalVar = "I am a global variable"; // 'var' in global scope
//let globalLet = "I am a global let variable"; // 'let' in global scope
//const globalConst = "I am a global const variable"; // 'const' in global scope

//console.log(window.globalVar); // Accessible anywhere
//console.log(window.globalLet); // Undefined // rule: 'let' and 'const' do not create properties on the global object.
//console.log(window.globalConst); // Undefined // rule: 'let' and 'const' do not create properties on the global object.

// Nested function scope example
// scope chain example
//var is 
var a = 10; // global variable
let b = 20; // global variable
const c = 30; // global variable
function accessGlobal() {
    //var a = 1000; // local variable
    //let b = 2000; // local variable
    //const c = 3000; // local variable
    function innerFunction() {
        //var a = 100; // local variable
        //let b = 200; // local variable
        //const c = 300; // local variable
        console.log(a+b+c); // accesses local variables
    }
    innerFunction();
    console.log(a+b+c); // accesses local variables
}
accessGlobal(); // function call
console.log(a+b+c); // accesses global variables