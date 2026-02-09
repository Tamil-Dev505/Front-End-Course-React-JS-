// Array

let arr = [10, 100, 1000, 10000]

for(let iterator of arr){   // its iterate a object by using the object reference
    console.log(iterator);

}

// String

let str = "javascript"

for (let word of str){
    console.log(word);
}

// Generator Function

function* genfunc(){
    yield 1
    yield 2
    yield 3

}
let iterator = genfunc()
for (let ban of iterator){
    console.log(ban);
}

// object iterate - in for of loop object is not iterate 

let obj = {
    id:1
}

for (let key of obj){
    console.log(key)
}