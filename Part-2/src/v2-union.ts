// Literal Type

type Status = "Pending"
const status : Status ="Pending"
// console.log(status);



// Basic Union

type Identity = string | number
const id : Identity = "HMS"
const id2 : Identity = 520 
// console.log(id, id2);



// Literal Union

type Role = "user" | "manager" | "admin"
const userRole : Role = "admin"
const userRole2 : Role = "manager"
// console.log(userRole, userRole2);



// Object Union

type Admin = { id: number, role: "admin", privileges: string[] }
type Member = { id: number, role: "member", plans: string[] }

type User = Admin | Member
const user : User = { id: 123, role: "member", plans: ["ABC", "DEF", "GHF"] }

// console.log(user);