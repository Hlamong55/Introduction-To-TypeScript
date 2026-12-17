// Type Assertion
// "as" syntax
const Status2 = "pending";
const showStatus = (status) => {
    console.log("Your current application is" + status);
};
showStatus(Status2);
const config = {
    port: 5000
};
const currentPort = config.port;
// const currentPort: number = config.port as number;
// constant Assestion
const configuration = {
    port: 3000,
    prefix: "api/v6"
};
export {};
// X configuration.port = 1234
