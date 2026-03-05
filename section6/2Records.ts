type Employee = {
  name: string,
  position: string,
  [key: string]: string | number
}

const john: Employee = {
  name: 'John',
  position: 'Programmer',
  email: 'john@company.com',
  age: 123,
  salary: 50000// just added
}

const ivy: Employee = {
  name: 'Ivy',
  position: 'Programmer',
  email: 'ivy@company.com',
  age: 123,
  salary: 50000// just added
}

type EmployeeDictionary = {
  [id: string]: Employee
};

const employeeRecord: Record <string, Employee> = {
  abc: john,
  def: ivy
}

type Position = 'Programmer' | 'Manager' | 'CEO';
type PositionSalaries = Record<Position, { salary: number }>;

const salaries: PositionSalaries = {
  Programmer: {
    salary: 5000
  },
  Manager: {
    salary: 4000
  },
  CEO: {
    salary: 1000
  },
  // 'Scrum Master': { 
  //   salary: 500
  // }
}

console.log(salaries);