type Position = 'Programmer' | 'Manager' | 'CEO' | 'Scrum Master';

type Employee = {
  name: string;
  position: Position;
}

type EmployeeKeys = keyof Employee

const john: Employee = {
  name: 'John',
  position: 'Programmer'
}


function getEmployeeProperty(emp: Employee, key: EmployeeKeys) {
  return emp[key];
}

function getProperty(employee: any, key: string) {
  return employee[key];
}

function getProps<T, K extends keyof T>(arg: T, key: K): T[K] {
  return arg[key];
}

const johnProps = getProps(john, 'name');


function getObjKeys<T extends object>(arg: T) {
  return Object.keys(arg);
}

function getObjKeys2<T extends Record<string, any>>(arg: T): Array<keyof T> {
  return Object.keys(arg);
}



const someKeys = getObjKeys2([]);

const getExistingKeys = getObjKeys({
  abc: 'defg'
});

console.log(someKeys, getExistingKeys);