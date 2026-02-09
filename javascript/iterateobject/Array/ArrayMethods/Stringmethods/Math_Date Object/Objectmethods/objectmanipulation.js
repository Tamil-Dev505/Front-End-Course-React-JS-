// objerct types

let person = {
    Name : "Tamil",
    age : 30
}
//console.log(person);

//let arr = [1,2,3,4]
//console.log(arr);



//Object.create - it creates a object and access a object values by prototypal

//let newobj = Object.create( person)
//newobj.location = "tamilnadu"
//console.log(newobj.__proto__ );
//console.log(Object.getPrototypeOf(newobj));
//console.log(newobj.age);
//console.log(newobj);

//Object.assign - assign a values and access from another object

//let person1 ={
//    id : "Qui123",
//    nmae1: "Tamil"
//}
//let newobj1 = Object.assign(person1,{role:"frontend developer", salary:500000})
//console.log(person1);
//console.log(newobj1);

// object.entries - we have entry details of values as object

let employee ={
    eName: "Tamil",
    role: "React Developer"
}

let multiArr = Object.entries(employee)
multiArr.push(["Name","raja"])
console.log(multiArr);


// object.fromEntries - we access a value from entries

let normalobj = Object.fromEntries(multiArr)
console.log(normalobj);

//object.keys - it returns only a key

let onlykeys = Object.keys( normalobj)
console.log(onlykeys);

// object.values - it returns only a values
let onlyvalues = Object.values(normalobj)
console.log(onlyvalues);

//object.freeze - it is freeze a objects we cannot access a object 
let newobj = {
    id:1
}
Object.freeze(newobj)

newobj.name1 = "Javascript"
newobj.name1="dfr123"
console.log(newobj);

//object. isFrozen - it return true or false wether it is freeze or not]


console.log(Object.isFrozen(newobj));