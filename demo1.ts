let message: string = "hello"; //strong typing in TS, data type is declared as string.Only string value can be stored
console.log(message);
//message = 2 //not possible to assign number

let studage: number = 20;
console.log(studage);

let numberarray: number[] = [1,2,3];
console.log(numberarray);

let isinactive: boolean = false;
console.log(isinactive);

let data: any = "hello";
console.log(data);
data = 2;
console.log(data);

function add(a:number,b:number): number { //need to declare data type for function parametres and return type
    return a+b;
}
//console.log(add(3,"4")); //error throws if quote is given for 4
console.log(add(3,4));

//objects
let user:{name:string, age:number, location:string} = {name:"Bob",age:34, location:"USA"};
//user.location:string = "USA"; //external assignation of properties is not possible in typescript
console.log(user);

//command to run the code - tsc demo1.ts, node demo1.js
