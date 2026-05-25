"use strict";
let char = 'mario';
let age = 30;
let isBlackBelt = false;
// character = 20
char = 'luigi';
//isblackBelt = 'yes'; // error | type save
isBlackBelt = true;
const circ = (diameter) => {
    return diameter * Math.PI;
};
let names = ['luigi', 'mario', 'yoshi'];
names[3] = "peach";
names.push('toad');
console.log(circ(10));
names.forEach(name => {
    console.log(name);
});
let numbers = [10, 20, 30, 40];
numbers.forEach(n => console.log(n));
