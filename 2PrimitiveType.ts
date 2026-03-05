let firstName: string = 'John';
let isAdmin: boolean = false;
let age: number = 30;


let duties: string[] = ['write code', 'fix bugs'];
let car: null = null;
let bicycle: undefined = undefined;

let work = (): void => {
  console.log('working....');
}

let salary: bigint = 50n;
let logo: symbol = Symbol('emerald');
let all: (string | boolean | number | null | undefined | string[] | (() => void) | bigint | symbol)[] = [firstName, isAdmin, age, car, bicycle, duties, work, salary, logo];

for (let item of all) {
  console.log(String(item) + ' is ' + typeof item);
}