// Type Assertion
// "as" syntax

type Status = "pending" | "approved" | "rejected";

const Status2: string = "pending";

const showStatus = (status: Status) => {
    console.log("Your current application is" + status);
}

showStatus(Status2 as Status);