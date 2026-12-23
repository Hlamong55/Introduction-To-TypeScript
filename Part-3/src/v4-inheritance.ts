//* Inheritance: a Manager is an Employee with an additional responsibility.

class Employee {

    constructor(
        public name: string, 
        private _baseSalary: number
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


    describe(): string {
        return `${this.name} earns ${this.baseSalary}`;
    }
};


const employee = new Employee("Hlamong", 10000);
// const employee2 = new Employee("Bijoy", 8000); 

console.log(employee.describe());





class Manager extends Employee {
    // teamMemberCount: number;
    // constructor(name: string, _baseSalary: number, teamMemberCount: number,) {
    //     super(name, _baseSalary)
    //     this.teamMemberCount = teamMemberCount;
    // }

    constructor(
        name: string, 
        _baseSalary: number, 
        public teamMemberCount: number
    ) {
        super(name, _baseSalary)
    }


    describeWork(): string {
        return `${this.name} manages ${this.teamMemberCount} people`;
    }

    // describeManager(): string {
    //     return `${this.name} earns ${this._baseSalary} people`;
    // }

    // => Parent property (_baseSalary) can be accessible in Child if constructor (_baseSalary) would become "Protected" instead of "Private"
}


const manager = new Manager ("Bijoy", 20000, 15);

console.log(manager);
console.log(manager.describeWork());


