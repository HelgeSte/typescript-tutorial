// explicit types
let character: string;
let age: number;
let isLoggedIn: boolean

// arrays
age = 30;
isLoggedIn = true;

let ninjas: string[] = []; // add = [] to initialize the array, to make it possible to use push
ninjas.push('shaun');

// union types
let mixed: (string|number)[] = []; // using union, to  allow strings and nubmers
mixed.push('hello');
mixed.push(20); 
console.log(mixed);

let uid: string|number; // don't need parantheses on non-arrays
uid = '123';
uid = 123;

// objects
let ninjaOne: object;
ninjaOne = {name: 'yoshi', age: 30};
//ninjaOne = [] // allowed, array is an type of object
//let ninjaTwo: {}    // declare object

let ninjaTwo: {
    name: string,
    age: number,
    beltColour: string
}

ninjaTwo = {name: 'mario', age: 30, beltColour: 'red'};