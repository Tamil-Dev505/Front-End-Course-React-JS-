// object

//let userProfile = {
//    userName : "Tamil",
//    age: 30,
//    haircolor: "Black",
//    eyecolor: "Brown",
//    eat: function(){
//        console.log("I am Gonna eat Ice cream");
//        return "tamil"
//    }
//}

//console.log( userProfile.haircolor, userProfile.age);
//console.log(userProfile.userName);
//console.log(userProfile.eat());
//let icecream = userProfile.eat();
//console.log(icecream);


// string literal
let vehicle = {
    "vehicleType" : "four-wheeler",
    "Price" : 200000,
    fueltype : "petrol",
    "seater type" : ["two", "three", "four"]
}
console.log(vehicle["vehicleType"]);
console.log(vehicle["fueltype"])
console.log(vehicle["seater type"][1]);

//shorthand Assigned property
//Dynamic Property

let uName = "raja"
let age = 25
let dynamicProp = "empid"
let person1 = {
    uName,
    age,
    ["dynamicProp"] : "If1505",
    [dynamicProp] : "udf321"

}
console.log(person1)
console.log(person1.age, person1.uName, person1.dynamicProp)
console.log(person1[dynamicProp])