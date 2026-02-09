

let flavours = ["vanilla", "chocolate", "butterscotch", "strawberry"];
//console.log(flavours); 
console.log("First flavour:", flavours[0]);
console.log("Second flavour:", flavours[1]);
console.log("Third flavour:", flavours[2]);
//console.log("Fourth flavour:", flavours[3]);
console.log("Total flavours available:", flavours.length);
console.log(flavours[flavours.length - 1]); // Accessing last element

/* Rules and features of Arrays in JavaScript
1. Arrays can hold multiple values of different data types and stored in a single variable.
2. Arrays are zero-indexed, meaning the first element is at index 0. 
3. Arrays have a dynamic size, allowing elements to be added or removed.
4. Arrays come with built-in methods for common operations like adding, removing, and iterating over elements.
5. Arrays can be nested, meaning an array can contain other arrays as elements.
6. Arrays are objects in JavaScript, which means they have properties and methods.
7. You can use loops or array methods like forEach, map, filter, and reduce to work with array elements.
8. It can hold Homogeneous (same data type) or Heterogeneous (different data types)
9. It can hold data types or different data types like Number, String, Boolean, Object, Null, Undefined, etc.
10. Elements can be accessed and modified using their index positions.
11. Arrays are flexible in size and can grow or shrink as needed.

Two types to create an array:
1. Using Array Literal Syntax: let arr = [element1, element2, ...];
2. Using the Array Constructor: let arr = new Array(element1, element2, ...);
*/

let sampleArray = [1, "Tamil", true, null, undefined, {name: "Kumar"}, [10, 20, 30]];
console.log(sampleArray)

// array constructor

let newArray = new Array();
newArray[0] = "Apple";
newArray[1] = "Banana";
newArray[2] = "Cherry";
newArray[3] = 100;
console.log("New Array:", newArray);
console.log(newArray.length);

// Dense arrays vs Sparse arrays

let denseArray = [1,2,3,4,5] // Contiguous memory allocation 
//               1004, 1008, 1012, 1016, 1020 

//formula = baseAddress + (index * elementSize)
//          1004 + (0 * 4) = 1004

let SparseArray = [10,20,,40,,60  ];  // Hash Table or Hash Map
console.log("Sparse Array:", SparseArray);