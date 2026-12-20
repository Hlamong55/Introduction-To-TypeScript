// "typeof"
let x = ["qwe"];
console.log(typeof x);
// Type Guard
const print = (value) => {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    else {
        return value;
    }
};
const loggedUser = {
    name: "Hlamong",
    address: {
        house: 25,
        area: "Notun Para"
    }
};
const showInfo = (user) => {
    if (user && user.address) {
        console.log(user.address.area);
        return;
    }
    throw new Error("User not found!");
};
export {};
