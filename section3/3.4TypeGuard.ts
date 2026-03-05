
export {}

type Salary = {
  amount: number
}


function isSalary(arg: any): arg is Salary {
  return (('amount' in arg) && (typeof arg.amount === 'number'))
}


function pay(arg: unknown) {
  if (isSalary(arg)) {
    console.log
  }
}