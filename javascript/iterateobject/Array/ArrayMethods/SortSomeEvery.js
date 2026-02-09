//Ascending order

//let arr = [10,5,100,30,6,2]
//let newarr = arr.sort((a,b)=>{return a-b})

// a-b => positive, a>b => Swapping
// a-b => negative, a,b => no swap

// a - b => 10 - 5 => 5 => [5,10,100,30,6,2]
// a - b => 10 - 100 => -90 => [5,10,100,30,6,2]
// a - b => 100 - 30=> 70 =>[5,10,100,30,6,2]
// [2,5,6,10,30,100] // sorted in ascending order

//console.log(newarr);




// Descending order

//b-a => positive, b>a => swap
//b-a => negative, b<a => noswap

//let newarr =[10,20,50,6,80,40,true,"100A"]
//let descendingsort = newarr.sort( (a,b)=> {return b-a})

// b - a => 20 - 10 => 10 => [20,10,50,6,80,40,true,"100"]
// b - a => 50 - 10 => 40 => [20,50,10,6,80,40,true,"100"]
// b -a => 50 - 20 => 30 => [50,20,10,6,80,40,true,"100"]
//['100',80,50,40,20,10,6,true]
//b-a => "100A" - true => nan => [10,20,50,6,80,40,true,"100A"]
//console.log(descendingsort);

//Some & Every

let arr1 = [1,2,3,4,5]        // some = some is like logical or if one condition is true the condition is satisfied
let value = arr1.some((ele, ind, arr)=>{
    return ele%2 == 0
})

let value1= arr1.every((ele, ind, arr)=>{  //Every = in this all condition have to satisfied 
    return ele%2 == 0
})
console.log(value, value1);

