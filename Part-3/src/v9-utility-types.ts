//* Utility Types

// 1. Partial
interface User {
    id: string;
    name: string;
    email: string;
}

const updateProfile = (id: string, date: Partial<User>) => {
    // backend logic
};

updateProfile("Marma", { name: "Hlamong" });




// 2. Required
interface Config {
  apiKey?: string;
  timeout?: number;
}

const initialize = (config: Required<Config>) => {
  // some logic
};

initialize({ apiKey: "abcde", timeout: 3000 });




// 3. Pick
interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
}

type ProductPreviw = Pick<Product, "name" | "description">;

const preview: ProductPreviw = {
    name: "Iphone 15 Pro",
    description: "Apple Phone",
}




// 4. Omit
interface Employee {
    id: number;
    name: string;
    salary: number;
    nid: string;
}

type publicEmployee = Omit<Employee, "salary" | "nid">

const office: publicEmployee = {
    id: 123,
    name: "Bijoy",
}




// 5. Record
type Environment = "development" | "staging" | "production";

const apiUrls: Record<Environment, string> = {
    development: "http://localhost:3000",
    staging: "https://staging.api.com",
    production: "https://api.com",
}