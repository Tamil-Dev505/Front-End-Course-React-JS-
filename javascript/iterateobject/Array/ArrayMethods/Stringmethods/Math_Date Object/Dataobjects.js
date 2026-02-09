// Date.getFullYear()

let date = new Date()
console.log(date);

console.log(date.getFullYear());

// Date.getMonth()

console.log(date.getMonth() + 1);

// Date.getdate()

console.log(date.getDate());

// Date.getHours()

console.log(date.getHours());

// Date.getseconds()

console.log(date.getSeconds());

// Date.setFullYear(year, month, day)

date.setFullYear(2025)
console.log(date);

// Date.setmonth(month, day)

date.setMonth(12, 15)
console.log(date);
console.log(date.toLocaleDateString()); // it shows a date
console.log(date.toDateString()); // it shows day and date
console.log(date.toLocaleString()); // it shows a date and time only
console.log(date.toLocaleTimeString()); // it shows a time only

// Set Date methods
date.setFullYear(2025, 1, 15);
console.log(date);
date.setDate(20)
console.log(date)