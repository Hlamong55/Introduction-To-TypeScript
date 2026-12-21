//** some caveat of Type Guard
const printAll = (x) => {
    if (x && typeof x === "object") {
        for (let str of x) {
            console.log(str);
        }
    }
    else if (typeof x === "string") {
        console.log(x);
    }
    else {
        console.log("");
    }
};
// printAll(null);
//** Equality
const compare = (x, y) => {
    if (x === y) {
        console.log(x, y);
    }
};
const checks = (x) => {
    if (x !== null) {
        if (typeof x === "object") {
            for (let str of x) {
                console.log(str);
                return;
            }
            ;
        }
        console.log(x);
        return;
    }
    console.log("");
};
const move = (animal) => {
    if ("fly" in animal) {
        animal.fly();
        return;
    }
    animal.swim();
};
//** "instanceof" check 
const date = new Date();
const err = new Error("Something went wrong!");
// console.log(date instanceof Date);
// console.log(err instanceof Error);
const showDate = (x) => {
    if (x instanceof Date) {
        console.log(x.toISOString());
        return;
    }
    const date2 = new Date(x);
    console.log(date2.toISOString());
};
// showDate(new Date("12-12-2001"));
showDate("12-12-2001");
const getArea = (shape) => {
    if (shape.kind === "circle") {
        console.log(shape.radius);
    }
    else {
        console.log(shape.sideLength);
    }
};
export {};
