

//let arr = [10,20,30,40,5,6,7,8,9]

//let fval = arr[0]

//let [a,b,c,d] = arr
//let[a,,,d] = arr
//let[a1,a2,a3,...a4] = arr  //rest operator in destructuring
//console.log(a1,a2,a3,a4);


// nested destructuring
let nestArr = [1,2,3,4, [10 , 20 ,[30,40]]]
let [a,b,c,d,[e,f],...g] = nestArr
console.log(nestArr); 