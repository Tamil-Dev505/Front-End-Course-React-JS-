// Currying in JavaScript
// A technique of evaluating function with multiple arguments as a sequence of functions with a single argument

//function add(a,b,c){  // uncurried function
//    console.log("Sum is:", a + b + c);
//}
//add(10, 20, 30); // function call

function add(a){   // currying function
    return function(b){
        return function(c){  // chained function
            console.log("Curried Sum is:", a + b + c); // using all parameters
        }
    }
}

add(10)(20)(30); // function call

let curriedAdd = add(5); // partial application
let curriedAddB = curriedAdd(15);
curriedAddB(25); // function call  
//console.log(curriedAdd); // Output: [Function (anonymous)]
//console.log(curriedAddB); // Output: [Function (anonymous)]