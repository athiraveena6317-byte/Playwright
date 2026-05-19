"use strict";
let message = "hello"; //strong typing in TS, data type is declared as string.Only string value can be stored
console.log(message);
//message = 2 //not possible to assign number
let studage = 20;
console.log(studage);
let numberarray = [1, 2, 3];
console.log(numberarray);
let isinactive = false;
console.log(isinactive);
let data = "hello";
console.log(data);
data = 2;
console.log(data);
function add(a, b) {
    return a + b;
}
//console.log(add(3,"4")); //error throws if quote is given for 4
console.log(add(3, 4));
//objects
let user = { name: "Bob", age: 34, location: "USA" };
//user.location:string = "USA"; //external assignation of properties is not possible in typescript
console.log(user);
//command to run the code - tsc demo1.ts
