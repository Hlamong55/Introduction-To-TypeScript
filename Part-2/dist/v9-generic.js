const wrapInArray = (value) => {
    return [value];
};
const strArr = wrapInArray("ABC");
const numArr = wrapInArray(123);
strArr.map((item) => item.toLowerCase());
const userRes = {
    success: true,
    status: 200,
    data: {
        name: "Bijoy",
        role: "Admin",
    }
};
export {};
