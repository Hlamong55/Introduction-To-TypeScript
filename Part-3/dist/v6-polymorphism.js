//* Polymorphism: different employees respond differently to the same method call.
class Employee {
    name;
    _baseSalary;
    constructor(name, _baseSalary) {
        this.name = name;
        this._baseSalary = _baseSalary;
    }
    get baseSalary() {
        return this._baseSalary;
    }
    set baseSalary(newSalary) {
        if (newSalary < 0) {
            throw new Error("Salary can't be negative value");
        }
        this._baseSalary = newSalary;
    }
    calculatePay(taxRate) {
        return this.baseSalary - this.baseSalary * taxRate;
    }
}
;
const employee = new Employee("Joy", 25000);
console.log(employee.calculatePay(0.15));
// 2nd Example
class Manager extends Employee {
    calculatePay() {
        return this.baseSalary + 3000;
    }
}
const manager = new Manager("XYZ", 40000);
console.log(manager.calculatePay());
// 3rd Example
class Developer extends Employee {
    type;
    constructor(name, _baseSalary, type) {
        super(name, _baseSalary);
        this.type = type;
    }
    calculatePay(taxRate) {
        return this.baseSalary + 3000 - this.baseSalary * taxRate;
    }
}
const developer = new Developer("Mong", 30000, "Full-Stack");
console.log(developer.calculatePay(0.15));
export {};
