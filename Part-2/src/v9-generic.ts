const wrapInArray = <T>(value: T) =>{
    return[value];
};

const strArr = wrapInArray<string>("ABC");
const numArr = wrapInArray<number>(123);

strArr.map((item) => item.toLowerCase());




interface User {
    name: string;
    role: string;
}

interface Blog {
    title: string;
    desc: string;
    date: number;
}

interface ApiResponse<T> {
    data: T;
    success: boolean;
    status: number;
}

type UserResponse = ApiResponse<User>;
type BlogResponse = ApiResponse<Blog>;


const userRes: ApiResponse<User> = {
    success: true,
    status: 200,
    data: {
        name: "Bijoy",
        role: "Admin",
    }
};