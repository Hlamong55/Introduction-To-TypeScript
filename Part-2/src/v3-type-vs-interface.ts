// type alias vs interface

//? Interface is generally connected to objects
//? type alias is more connected to literals, unions, tuples, primitives



type ID = number;
// X interface id = number

type Role = "admin" | "user"
// X interface "admin" | "user"



interface User {
    name: string;
    id: ID;
    role: Role;
}

const user : User = {
    id: 123,
    name: "Hlamong",
    role: "admin",
}



interface Animal {
    species: string;
}

interface Cat extends Animal {
    breed: string;
}

const pet: Cat = {
    breed: "Persian",
    species: "Felix Catus"
}




type Vehicle = Car & {
    brand: string;
}

type Car = {
    model: string;
}

const car: Vehicle = {
    brand: "Toyota",
    model: "Corolla"
}




// Type Alias: Redeclare the same variable is not valid.
// Inteface: Merge the same redeclare variable

interface Employee {
    id: number;
}

interface Employee {
    name: string;
}

const employee: Employee = {
    id: 123,
    name: "Hlamong"
}