// char At - search the char at given index value

let str = "Hello World"

console.log(str.charAt(str.length-1));

//charCodeAt - by aaskey value

let str1 = "JAvascript"

console.log(str1.charCodeAt(6));

// concat - combining the string

let newstr = str.concat(" ",str1)
console.log(newstr);

// includes - boolean value is there or not : True Or False

let str2 = "Single Threaded"
console.log(str2.includes("i",1));

// index of - Searching The words by the index value form left to right

let newstr1 = "Kesavan"
console.log(newstr1.indexOf("a",4));

// Last index of - searching from right to left
let newstr2 = "Kesavan"
console.log(newstr1.lastIndexOf("a",4));

// repeat - repeat the values

let newstr3 = "Javascript"
console.log(newstr3.repeat(10))

// Replace // ReplaceAll  - Replcing the value

let str3 = "Js is a Script lang - Js"
console.log(str3.replace("Js", "Javascript"));
console.log(str3.replaceAll("Js", "Javascript"));

// Slice - slicing a value by index

let newstr4 = "Single Thread"

console.log(newstr4.slice(3));
console.log(newstr4.slice(3,8));
console.log(newstr4.slice(-3,-1));

// Substring & Substr - it slice by the length

let newstr5 = "Single Thread"
console.log(newstr5.substring(3));
console.log(newstr5.substring(3,8));
console.log(newstr5.substring(-3));
console.log(newstr5.substring(8,0));

// Split - to split the value

let words = "My Name is Tamil-Arasan"
console.log(words.split(" ", 2));
console.log(words.split("-", 1));

// Startswith - it like a boolean value it checks it true or false

let words1 = " My Name is Tamil-Arasan "
console.log( words1.startsWith("M"));
console.log( words1.startsWith("N", 3));
console.log( words1.startsWith("N", 4));

// ends with - boolean value

console.log(words1.endsWith("n",words1.length));
console.log(words1.endsWith("Tamil", 16));

// to lowercase - it change the string value to lowercase

console.log( words1.toLowerCase());

// to uppercase - it change the string value to uppercase

console.log(words1.toUpperCase());

// trim - it remove space at start and end

console.log(words1.trim())

// trimstart / trimLeft - it remove a space at start

console.log(words1.trimStart());
console.log(words1.trimLeft());

// trimend / trimright - it remove a space st end
console.log(words1.trimEnd());
console.log(words1.trimRight());