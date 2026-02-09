//let arr = [1,2,3,4]
//let arr1 = [5,6,7,8]

//concat method - independent new arr

//let newarr = arr.concat(arr1)
//let newarr1 = arr.concat(10,20,30) // cloning
//let newarr2 =[].concat(arr)

//arr[0] = 123;
//console.log(newarr, newarr1, newarr2, arr);

// slice Method

//let newarr = [10,2,3,5,6,9]

//let sliceval = newarr.slice()
//newarr[0] = 564

//let slicevl1 = newarr.slice(1)
//let sliceval2 = newarr.slice(1, 4)
//let sliceval3 = newarr.slice(0,3)
//console.log(sliceval, slicevl1, sliceval2, sliceval3);
//          (start, n-1)

// Flat Method - converting nested array into single array using flat method

//let arr = [1,2,3,[4,[5,6,[40,50,[70,80,[60,63]]]]]]

//let newarr = arr.flat(2)
//let newarr1 = arr.flat(Infinity)
//console.log(arr, newarr)
//console.log(newarr1)

//Fill Method - it fills the value by changing the values like slice method

let arr = [10,20,30,40]
arr.fill(101, 0 ,2)
arr.fill(123,2,4)
console.log(arr)