// some caveat of Type Guard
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
// Equality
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
checks("abcde");
const move = (animal) => {
    if ("fly" in animal) {
        animal.fly();
        return;
    }
    animal.swim();
};
export {};
