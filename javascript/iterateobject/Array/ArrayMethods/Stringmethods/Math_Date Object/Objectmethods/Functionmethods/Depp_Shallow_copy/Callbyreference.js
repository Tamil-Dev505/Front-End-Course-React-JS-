/* Call By Reference 

   Stack Memory

   | adress|variable         | value -> Reference / Pointer(Address) |
   |----------------|---------------------|
   | 0x100 | obj1            | 0X001               |
   | 0x104 | arr1            | 0X002               |
   | 0x108 | obj2            | obj1 = 0X001        |
   | 0x112 | arr2            | arr1 = 0X002               |
   
   

   Heap Memory

   | Adress | object     |
   |--------|------------|
   |0x001   | {name: "Tamil"} |
   |0x002   | [1,2,3] |
*/

let obj1 = {
    name : "Tamil"
}

let arr1 = [1,2,3]
let arr2 = arr1
arr1[0] = "one"

let obj2 = obj1

obj1name = "Raja"
obj2.role = "React developer"

console.log(obj1, obj2);
console.log(arr1,arr2);