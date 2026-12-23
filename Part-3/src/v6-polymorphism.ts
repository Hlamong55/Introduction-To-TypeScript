//* Polymorphism: different employees respond differently to the same method call.

class Employee {
    constructor(
        public name: string, 
        protected _baseSalary: number
    ) {}

    get baseSalary(): number {
        return this._baseSalary;
    }

    
    set baseSalary(newSalary: number) {
        if (newSalary < 0){
            throw new Error("Salary can't be negative value");
        }
        this._baseSalary = newSalary;
    }

    calculatePay(taxRate: number) {
        return this.baseSalary - this.baseSalary * taxRate;
    }

};

const employee = new Employee("Joy", 25000);
console.log(employee.calculatePay(0.15));




// 2nd Example
class Manager extends Employee {
    override calculatePay() {
        return this.baseSalary + 3000;
    }
}

const manager = new Manager("XYZ", 40000);
console.log(manager.calculatePay());




// 3rd Example
class Developer extends Employee {
    constructor(
        name: string, 
        _baseSalary: number,
        public type: string
    ) {
        super(name, _baseSalary)
    }

    override calculatePay(taxRate: number) {
        return this.baseSalary + 3000 - this.baseSalary * taxRate ;
    }
}

const developer = new Developer("Mong", 30000, "Full-Stack");
console.log(developer.calculatePay(0.15));
 