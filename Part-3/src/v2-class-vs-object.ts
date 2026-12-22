class Employee {
    name: string;
    baseSalary: number;


    constructor(name: string, baseSalary: number) {
        this.name = name;
        this.baseSalary = baseSalary;
    }
}

const employee = new Employee("Hlamong", 10000);
const employee2 = new Employee("Bijoy", 8000); 

console.log(employee);
console.log(employee2);