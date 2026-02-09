// Stack - To store primitive value
// Heap - To Store Non Primitive value



/* call By value

   Stack (Before Modification):
   |Address  | Variable    | value    |
   |________ |_____________|__________|
   |  0x100  |    x        |     10   |
   |  0x104  |    y        |    x = 10|
   |         |             |          |

    Stack (after Modification):
   |Address  | Variable    | value    |
   |________ |_____________|__________|
   |  0x100  |    x        |     10   |
   |  0x104  |    y        |     20   |
   |         |             |          |

*/

let x = 10;

let y = x;

//x = 20;
y = 20;

console.log(x, y);