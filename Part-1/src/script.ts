// Basic Types in TypeScript
let myString : string = "Learing TypeScript"
let myNumber : number = 520
let myBoolean : boolean = true
let mySymbol : symbol = Symbol()
let myBigInt : bigint = 100n



// Type function
const addTwo = (a : number, b : number) => {
    return a + b
}

console.log(addTwo(30,20))




// Array and Tuple an readonly modifier

const arr : string[] = ["Hlamong", "Bijoy", "Marma"]
const numArr : number[] = [123, 456, 789]
// const numArr : Array<number> = [123, 456, 789]

// Tuple: Fix size of array
// readonly: Don't allow push/pop
const ctgLatLong : readonly [number, number] = [22.3384, 91.8317] 






// Optional parameters
const concatName = (firstName: string, lastName?: string) =>{
    if (!lastName){
        return firstName;
    }
    return firstName + " " + lastName;
}
console.log(concatName("Bijoy"));



// Default parameters
const greetings = (name: string, greet = "Hello") => {
    console.log(greet + " " + name);
}
greetings("Bijoy");




// Rest parameters (...args)
const sum = (...numbers: number[]) =>{
    return numbers.reduce((total, sum) => total + sum, 0);
}

sum(1, 2, 3, 4, 5, 6, 7);



const logUserAction = (...args: [name: string, age: number, isActive: boolean]) => {

    const [name, age, isActive] = args;
    console.log( name + " is " + age + " year old. " + " is Active? " + isActive )
}

logUserAction("Bijoy", 25, true)