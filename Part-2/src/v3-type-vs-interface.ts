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
    role: "admin" | "member";
}

const user : User = {
    id: 123,
    name: "Hlamong",
    role: "admin",
}