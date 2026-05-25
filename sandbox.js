"use strict";
// explicit types
let character;
let age;
let isLoggedIn;
// arrays
age = 30;
isLoggedIn = true;
// union types
let ninjas = []; // add = [] to initialize the array, to make it possible to use push
ninjas.push('shaun');
// objects
let mixed = []; // using union, to  allow strings and nubmers
mixed.push('hello');
mixed.push(20);
console.log(mixed);
