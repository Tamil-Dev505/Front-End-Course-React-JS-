

// Reduce = Converting String value into Single value

let arr = [1,2,3,4,5]

// 1 + 2 + 3 + 4 + 5 => 15  sum of values

let totalval = 0;

for(let i = 0; i<arr.length; i++){
    totalval = totalval + arr[i]
}

// 1st => totalval = 0 + 1 = 1
//2nd => totalval = 1 + 2 = 3
//3rd => totalval = 3 + 3 = 6
//4th => totalval = 6 + 4 = 10
//5th => totalval = 10 + 5  = 15
console.log(totalval);

let totalval1 = arr.reduce((acc, celem, index, array) => {return acc+celem }, 0)
// 1st => acc + celem = 0 + 1 = 1
//2nd =>   1 + 2 = 3
//3rd => 3 + 3 = 6
//4th => 6 + 4 = 10
//5th => = 10 + 5  = 15

console.log(totalval1);

let employees = [
    {eName: "Xyz", Salary:1000},
    {eName: "abc", Salary:10000},
    {eName: "raja", Salary:30000},
    {eName: "ram", Salary:20000},


]

let calcTotalSalary = employees.reduce( (acc , cElememt) => {return acc+cElememt.Salary}, 0)

console.log(calcTotalSalary);