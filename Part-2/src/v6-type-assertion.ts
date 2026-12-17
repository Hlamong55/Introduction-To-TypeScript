// Type Assertion
// "as" syntax

type Status = "pending" | "approved" | "rejected";

const Status2: string = "pending";

const showStatus = (status: Status) => {
    console.log("Your current application is" + status);
}
showStatus(Status2 as Status);




// Non-null Assertion: (!) / as
interface Config {
    port?: number;
}

const config: Config = {
    port: 5000
}

const currentPort: number = config.port!; 
// const currentPort: number = config.port as number;





// constant Assestion

const configuration = {
    port: 3000,
    prefix: "api/v6"
} as const

// X configuration.port = 1234