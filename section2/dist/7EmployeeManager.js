"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const crypto_1 = require("crypto");
function generateEmployeeID() {
    return parseInt((0, crypto_1.randomBytes)(4).toString('hex'), 16);
}
function createEmployee(name, email, salary) {
    return {
        name: name,
        id: generateEmployeeID(),
        email: `${email}@job.com`,
        salary: ++salary
    };
}
const Alice = createEmployee('Alice', 'alice', 70000);
const Jules = createEmployee('Jules', 'jules', 80000);
const newEmployees = [Alice, Jules];

const welcomeMessage = (employee) => {
    console.log(`Welcome ${employee.name}! Your employee ID is ${employee.id} and your email is ${employee.email}.`);
};
newEmployees.forEach(emp => welcomeMessage(emp));
//# sourceMappingURL=7EmployeeManager.js.map