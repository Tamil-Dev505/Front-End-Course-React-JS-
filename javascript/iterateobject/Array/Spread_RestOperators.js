//Array in Spread operator

//let hobbies = ["Cricket", "FootBall", "Baseball"]
//let hobbies1 = ["Golf", "Racing", "Singer"]

//let newArr = [...hobbies, ...hobbies1]   // it is primitive values
//hobbies[0] = "shuttle"
//let newArr1 = [...newArr, "Challenger", "Driver"]
//console.log(newArr, newArr1);

//let  newArr = hobbies  // call by reference or pass by reference
//newArr[0] = "kho kho"
//hobbies[2] = "Handball"
//console.log(newArr, hobbies);  // it will make disadvantage because of memory address thats why we using spread operators


//object

let empdet = {
    empid : "YU344",   // clone the object 
    empname: "Tamil",
    emprole: "React Developer"
}
let team2 = {...empdet, empid: "YU786",empsalary : 100000, team2design:"Full Stack Developer"}
console.log(team2);

//function
// rest parameter or rest operator

function restparams(a,b,...arr){   // in rest operator it store all values in array at same time
    console.log(a,b,arr)
} // rest parameter is must be in last // it is only used in function

restparams(10,20,30,40)

