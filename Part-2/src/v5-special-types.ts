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