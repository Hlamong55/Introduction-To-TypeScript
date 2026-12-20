// "typeof"

let x = ["qwe"];
console.log(typeof x);




// Type Guard
const print = (value: string | number) => {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    else {
        return value;
    }
};





//  Truthiness
type User = {
    name: string;
    address?: {
        house: number;
        area: string;
    }
} | null ;

const loggedUser: User = {
    name: "Hlamong",
    address: {
        house: 25,
        area: "Notun Para"
    }
};

const showInfo = (user: User) => {
    if (user && user.address) {
        console.log(user.address.area);

        return;
    }
    throw new Error("User not found!");
}