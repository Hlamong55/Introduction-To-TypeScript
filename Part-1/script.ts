// Basic Types in TypeScript

let myString : string = "Learing TypeScript"
let myNumber : number = 520
let myBoolean : boolean = true
let mySymbol : symbol = Symbol()
let myBigInt : bigint = 100n



const addTwo = (a : number, b : number) => {
    return a + b
}

console.log(addTwo(10,20))