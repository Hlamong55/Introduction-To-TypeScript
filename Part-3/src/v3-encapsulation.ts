//* Encapsulation: protect a state and change it through methods.

// Access Modifier:
// -> public
// -> private
// -> protected

// => readonly 


class Employee {

    constructor(
        public name: string, 
        private _baseSalary: number
    ) {}


    get bonusSalary(): number {
        return this._baseSalary + 6000;
    }


    get baseSalary(): number {
        return this._baseSalary;
    }

    
    set baseSalary(newSalary: number) {
        if (newSalary < 0){
            throw new Error("Salary can't be negative value");
        }
        this._baseSalary = newSalary;
    }

};


const employee = new Employee("Hlamong", 10000);
const employee2 = new Employee("Bijoy", 8000); 


// employee2.baseSalary = 12000;
console.log(employee2.bonusSalary);