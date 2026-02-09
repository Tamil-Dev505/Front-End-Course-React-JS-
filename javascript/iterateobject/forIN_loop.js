// for in loop mainly using for iterating a object
// object

let person1 = {
    uName : "Tamil",
    Job : ["FSD", "AIDS", "CSE", "IT"],
    Familydetails : {
        Totalmembers :5,
    Siblings : ["a", "b", "c"]
    },
    walk(){
        console.log("This is car")
    }
}

for (let key in person1){
    console.log(person1[key]);
}

// array
let arr = [12,13,14,15,16];
for(let key in arr){  // the key points a index
    console.log(arr[key])
}

// string
let str = "Innovo crysta"
for(let key in str){
    console.log(str[key]+1)
}