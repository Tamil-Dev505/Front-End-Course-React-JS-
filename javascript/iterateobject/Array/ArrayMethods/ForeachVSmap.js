// For Each Method

let fruits = ["Apple","Orange","grapes","Mango"]

//fruits.forEach(printFruit)

//function printFruit(currentElement, Index, totalarray){
//    console.log(currentElement, Index, totalarray);
//}

// Map Method

//fruits.map(function(currentElement,Index,totalarray){
//    console.log(currentElement,Index,totalarray);
//
//})

//let newarr = fruits.forEach( (cElement) => {
    //console.log(cElement.toUpperCase());
  //  return cElement
    
//})
//console.log(newarr);

//let newarr1 = fruits.map( (cElement,index) => {
//    return {id: index+1,fruit: cElement}
    
//})
//console.log(newarr1);

//chaining method
//let newarr = fruits.map(cEle => cEle.toUpperCase()).sort().fill("123")
//console.log(newarr);

//let arr =  fruits.forEach(cEle => cEle.toUpperCase()).sort().fill("123") // it is not possible to chaining
//console.log(arr);

// condition based statement

let arr2 = fruits.map((cEle ) => {return cEle == "Apple"} )  // boolean values true or false
console.log(arr2)

fruits.forEach(val => console.log(val == "Apple"))
