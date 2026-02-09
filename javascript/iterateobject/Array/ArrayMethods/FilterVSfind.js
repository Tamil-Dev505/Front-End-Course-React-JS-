// FILTER METHOD
let empl =[
    {empname:"Tamil",Salary:150000},
    {empname:"raja",Salary:100000},
    {empname:"ram",Salary:120000},
    {empname:"jhon",Salary:180000},
    
]

let filterdata = empl.filter((val,index,array) => {
    console.log(index);
    return val.Salary>110000
} )
//(100000>110000)
//let filterdata = empl.filter(val => val.Salary>110000).fill({id:1,name1:"kyz"})  // chaining method
//empl.filter(val => console.log(val))  // WRITTEN IN PRINTING STATEMENT
console.log(filterdata);

//FIND METHOD

let filterDatabyfind = empl.find((val,index,array)=>{
    console.log(index);
    return val.Salary>100000
} )
console.log(filterDatabyfind);