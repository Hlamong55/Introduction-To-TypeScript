// some caveat of Type Guard

const printAll = (x: string | string[] | null) => {
    if (x && typeof x === "object") {
        for (let str of x) {
            console.log(str);
        }
    } else if (typeof x === "string") {
        console.log(x);
    } else {
        console.log("")
    }
};
// printAll(null);




// Equality
const compare = (x: number | string, y: number | boolean) => {
    if (x === y) {
        console.log(x, y);
    }
};


const checks = (x: string | string[] | null) => {
    if (x !== null) {
        if (typeof x === "object") {
            for (let str of x) {
            console.log(str);

            return;
        };
        }
        console.log(x);
        return;
    }
    console.log("");
}
checks("abcde");




// "in" operator
type Bird = { fly: () => void };
type Fish = { swim: () => void };

const move = (animal: Bird | Fish) => {
    if ("fly" in animal) {
        animal.fly();
        return;
    }
    animal.swim();
}