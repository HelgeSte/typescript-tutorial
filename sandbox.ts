let char:string = 'mario';
let age:number = 30;
let isBlackBelt:boolean = false;

// character = 20
char = 'luigi';

//isblackBelt = 'yes'; // error | type save
isBlackBelt = true;

const circ = (diameter:number) => {
    return diameter * Math.PI;
}

let mixed = ['ken', 4, 'chun-li', 8, 9] // eller let mixed:(string|number)[] = [...]

mixed.push('ryo');
mixed.push(10);
mixed[0] = 3;

// object
let ninja = {
    name: 'mario',
    belt: 'black',
    age: 30
};

ninja.age = 40;
ninja.name = 'ryu';
ninja = {age: 40, name: '30', belt: 'blue'}; // cannot add extra or leave out properties