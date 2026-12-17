// 1. Top types
let xyz = "Hello Hlamong";
xyz = 123;
xyz.length;
const abc = "Hello Bijoy";
// abc.length;
// 2. Core types
let something;
const num = 123;
something = num;
const currentUser = null;
// 4. Unit types: Void, Undefined
const greet = () => {
    console.log("Hello World");
};
greet();
const anotherGreet = () => {
    console.log("Hello World");
    return undefined;
};
const greetings = anotherGreet();
console.log(greetings);
// 5. Bottom types
const getError = (msg) => {
    throw new Error(msg);
};
const x = getError("You are wrong");
export {};
