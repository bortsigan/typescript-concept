import { randomBytes } from 'crypto';

type Employee = {
  name: string;
  id: number;
  email: string;
  salary: number;
}

let generateEmployeeID = (): number => {
  return parseInt(randomBytes(4).toString('hex'), 16);
}

let createEmployee = (name: string, email: string, salary: number): Employee => {
  let data = {
    name: name,
    id: generateEmployeeID(),
    email: `${email}@job.com`,
    salary: ++salary
  };

  return data;
}

const Alice = createEmployee('Alice', 'alice', 70000);
const Jules = createEmployee('Jules', 'jules', 80000);
const newEmployees = [Alice, Jules];

const welcomeMessage = (employee: Employee): void => {
  console.log(`Welcome ${employee.name}! Your employee ID is ${employee.id} and your email is ${employee.email}.`);
}

newEmployees.forEach(emp => welcomeMessage(emp));