// 1. Top types
let xyz: any = "Hello Hlamong";
xyz = 123;
xyz.length;

const abc: unknown = "Hello Bijoy";
// abc.length;




// 2. Core types
let something: unknown;
const num: number = 123

something = num;




// 3. Nullish types
interface User {
    name: string;
}

type LoggedInUser = User | null;
const currentUser: LoggedInUser =  null;





// 4. Unit types: Void, Undefined
const greet = () => {
    console.log("Hello World");
}
greet();



const anotherGreet = (): undefined => {
    console.log("Hello World");
    return undefined;
}
const greetings = anotherGreet();
console.log(greetings);





// 5. Bottom types
const getError = (msg: string): never => {
    throw new Error(msg);
}

const x: string = getError("You are wrong");