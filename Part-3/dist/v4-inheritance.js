//* Inheritance: a Manager is an Employee with an additional responsibility.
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
    describe() {
        return `${this.name} earns ${this.baseSalary}`;
    }
}
;
const employee = new Employee("Hlamong", 10000);
// const employee2 = new Employee("Bijoy", 8000); 
console.log(employee.describe());
class Manager extends Employee {
    teamMemberCount;
    // teamMemberCount: number;
    // constructor(name: string, _baseSalary: number, teamMemberCount: number,) {
    //     super(name, _baseSalary)
    //     this.teamMemberCount = teamMemberCount;
    // }
    constructor(name, _baseSalary, teamMemberCount) {
        super(name, _baseSalary);
        this.teamMemberCount = teamMemberCount;
    }
    describeWork() {
        return `${this.name} manages ${this.teamMemberCount} people`;
    }
}
const manager = new Manager("Bijoy", 20000, 15);
console.log(manager);
console.log(manager.describeWork());
export {};
