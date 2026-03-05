const CEO = 'Jeff'; // immutable

const CeoObject = { // objects not immutable
  name: 'Jeff',
  company: 'Amazon'
};


CeoObject.name = 'Elon'; // mutable

const toUpperCaseNames = (names: readonly string[]): string[] =>{
 // names.push('Dave'); // error, cannot modify readonly array
  return names.map(name => {
    return name.toUpperCase()
  });
}


type Position = 'Programmer' | 'Manager' | 'CEO';

type Employee = {
  name: string;
  position: Position;
};

function paySalary(employee: Employee) {
  console.log(`Paying salary to ${employee.name} who is a ${employee.position}`);
}

// With as const, TypeScript sees:
/*
{
  readonly name: "John";
  readonly position: "Programmer";
}
*/
// Without as const, TypeScript sees:
/**
{
  name: string;
  position: string; // ← too wide
}
 */
const john = {
  name: 'John',
  position: 'Programmer'
} as const;


paySalary(john);
