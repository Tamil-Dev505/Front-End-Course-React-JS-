//let employee = { 
//    eName: "Tamil",
//    eSalary: 1000,
//    introyourself : function(a,b){
//        console.log(a+b, this.eName);
//    }
//}
//console.log(employee.eName);
//employee.introyourself(10, 20)


//var eName = "Raja"
//let employee1 = { 
 //   eName: "Tamil",
//    eSalary: 1000,
//    introyourself :(a,b) => {
//        console.log( this.eName);
//    }
//}
//employee1.introyourself(10,20)


// Call Method

let person ={
    pFName:"Raja",
    pLName:"Mani"
}

let person1 = {
    pid: "Iqi123",
    pFName:"Tamil",
    pLName:"Arasan",
    introyourself : function(a,b){
        console.log( this.pFName + " "+ this.pLName + (a+b));
        return (a+b)
    }
}
person1.introyourself.call(person, 10, 20)

person1.introyourself.apply(person, [100, 200])

let newfun = person1.introyourself.bind(person, 500, 300)
console.log(newfun());