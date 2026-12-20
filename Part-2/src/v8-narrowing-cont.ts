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

printAll(null);