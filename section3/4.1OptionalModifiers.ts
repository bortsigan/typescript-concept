type bonusPercent = 10 | 20 | 30;

type Salary = {
  amount: number,
  currency: 'USD' | 'EUR',
  yearlyBonus?: 10 | 20 | 30 // bonusPercent variable could be used here
}

type Employee = {
  name: string,
  salary: Salary
}

const JohnSalary: Salary = {
  amount: 6000,
  currency: 'USD',
  yearlyBonus: 10
}

const john: Employee = {
  name: 'John',
  salary: JohnSalary
}

let paySalary = (empl: Employee, extraWork?: string) => {
  if (empl.salary.yearlyBonus) {
    console.log(`Paying ${empl.name} a salary of ${empl.salary.amount} ${empl.salary.currency} with a yearly bonus of ${empl.salary.yearlyBonus}%.`);
  }

  if (extraWork) {
    console.log(`Paying extra for ${extraWork}.`);
  }
}

paySalary(john, 'overtime');
