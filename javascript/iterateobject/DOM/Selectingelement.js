console.log(document.body);

let heading = document.getElementsByTagName("h1") // elements get by tag name
console.log(heading);

let para1 = document.getElementsByClassName("para1") // elements get by class name
console.log(para1);

let uniqpara = document.getElementById("unique-para1") // elements get by id
console.log(uniqpara);

let nameAttri = document.getElementsByName("input1")  // elements get by attribute
console.log(nameAttri);


// Query Selctor()

//let selectone = document.querySelector("h1")
//let selectone = document.querySelector(".para1")
let selectone = document.querySelector("#unique-para1")
console.log(selectone.innerHTML);

// query selectorAll()

//let selectall = document.querySelectorAll("h1")
//let selectall = document.querySelectorAll(".para1")
let selectall = document.querySelectorAll("#unique-para1")
console.log(selectall);

let newe = document.createElement("h2")

newe.innerHTML = "Manipulting phase"
console.log(newe);
document.body.append(newe)






