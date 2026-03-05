type Programmer = 'Programmer';
type HR = 'HR';

const bestProgrammer: Programmer = 'Programmer';

type PositionType = Programmer | HR;

type EmployeePosition =  'Programmer' | 'HR' | 'Manager' 

let getSalaryPosition = (position: EmployeePosition): number => {
  if (position === 'Programmer') {
    return 1;
  } else if (position === 'HR') {
    return 60000;
  } else {
    return 70000;
  }
}

console.log(getSalaryPosition('Programmer')); // 80000