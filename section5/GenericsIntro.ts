// function toArray(arg: any): any[] {
//   return [arg];
// }


// function toArrayFromString(arg: string): string[] {
//   return [arg];
// }


// function toArrayFromNumber(arg: number): number[] {
//   return [arg];
// } 

// function toArrayFromBoolean(arg: boolean): boolean[] {
//   return [arg];
// }

let toArray = <T>(arg: T): [T] => {
  return [arg];
}

const myNameArray = toArray("Alice");

console.log(myNameArray.indexOf("A"));