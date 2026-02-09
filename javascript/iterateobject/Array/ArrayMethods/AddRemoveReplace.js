// pop - removing the last element of array
let arr = [100, 200, 300, 400, 500]
let popval = arr.pop()
console.log( popval,arr );

// push - add a element in an array

arr.push(550,700, "Tamil",56)
console.log(arr);

// Shift - Removing a first element in an array

arr.shift()
console.log(arr);

// unshift - add a element at beginning of a array
arr.unshift("Raja",12,"Gokul")
console.log(arr);

// splice - methods adds or remove array elements
const fruits = ["Apple", "Mango", "Orange", "Banana"]
fruits.splice(2, 2)
fruits.splice(2,1,"grapes")
console.log(fruits);