
enum Position {
  Programmer,
  HR,
  Manager,
  /**
   * CEO must recieve a bonus of at least 300% yearly
   */
  CEO
}

type Employee = {
  name: string,
  salary: number,
  position: Position
}


let payBonus = (empl: Employee) => {
  if (empl.position === Position.CEO) {
    // surprize bonus for programmers
    empl.salary += 1000;
  }
}

let employee: Employee = {
  name: 'Alice',
  salary: 5000,
  position: Position.Programmer
}


payBonus(employee);

console.log(`Employee ${employee.name} now has salary ${employee.salary}`);

type PositionType = 
  | 'Programmer'
  | 'HR'
  | 'Manager'
  | 'CEO';

let payAnnualBonus = (empl: Employee) => {
  let bonusPercentage: number = 0;

  switch (empl.position) {
    case Position.Programmer:
      bonusPercentage = 0.2;
      break;
    case Position.HR:
      bonusPercentage = 0.8;
      break;
    case Position.CEO:
      bonusPercentage = 30;
      break;
    default:
      // exhaustive enum
      const remVal: never = empl.position;
      break;
  }

  empl.salary += (empl.salary * bonusPercentage) / 100;
  console.log(`Annual bonus of ${bonusPercentage}% applied to employee ${empl.name}`);
}
