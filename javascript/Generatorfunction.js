// Example of a generator function in JavaScript
// A generator function is defined using the function* syntax and can yield multiple values over time, pausing and resuming its execution.
// It returns a generator object that conforms to both the iterable and iterator protocols.
// it holds the multiple values and we can iterate over them using next() method.

function* generatorFunction() {
    yield "first value";
    yield "second value";
    yield "third value";
    return "final value";
}
let generator = generatorFunction();

console.log(generator.next().value); // Output: first value
console.log(generator.next().value); // Output: second value
console.log("Tamil is great"); // Intermediate log it passes control back to main thread
console.log(generator.next().value); // Output: third value
console.log(generator.next().value); // Output: undefined (no more values to yield)

function* url(){
    yield "https:/"
    yield "/www.tamiltech.com/"
    yield "learnjavascript"
    return "end of url";
}
let myurl = url();
console.log(myurl.next().value);
console.log(myurl.next().value);
console.log(myurl.next().value);
console.log(myurl.next().value); 