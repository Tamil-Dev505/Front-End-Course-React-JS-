// Deep Copy - it is independent

//let a = 10;
//let b = a;

//a = 20;
//console.log(a,b);

//let obj1 = {
//    name1 : "Rajan",
//    role: "Developer"
//}

//let obj2 = { ...obj1 }  // using spread operator
//obj2.name1 = "Tamil"

//console.log(obj1, obj2);

//  object = Shallow copy

//let person ={
//    name1 : "John",
//    role: "Youtuber",
//    hobbies:{
//        cricket : "t20 player",
//        Football : "60mins"
//    }
//}
// object = Deep copy
//let person2 = {...person, hobbies : {...person.hobbies}}
//let person3 = JSON.stringify(person)  

//let newobj = JSON.parse(JSON.stringify(person))   // Deep copy
//person.role = "Developer"
//person.hobbies.cricket = "Odi player"
//console.log(person,person2);

//console.log(newobj);

// Shallow copy - array

let arr = [1,2,3,[4,5,6]]
let arr1 = [ ...arr ]

// Deep copy
let newarr = JSON.parse(JSON.stringify(arr))


arr[0] = "one"
arr[3][0] = "Four"

newarr[3][1] = "Five"

console.log(arr, arr1);
console.log(newarr);