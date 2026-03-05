
type objectWithTeam = {
  team: string;
}

type Programmer = objectWithTeam & {
  name: string;
  language: string;
}

// Generic constraint to ensure T has a 'team' property
// constrained generic type
function updateTeam<T extends objectWithTeam>(arg: T, newTeam: string) {
  arg.team = newTeam;
}

let employee: Programmer = {
  team: "Development",
  name: "Alice",
  language: "TypeScript"
}

updateTeam(employee, "Research");

console.log(employee);


type OldSchoolProgrammer<T extends 'Basic' | 'Lisp'> = {
  language: T;
  name: string;
}

const myWorkmate: OldSchoolProgrammer<'Basic'> = {
  language: 'Basic',
  name: 'Matthew'
}

function updateEmployee<T extends OldSchoolProgrammer<'Basic'>>(arg: T, newName: string) {
  arg.name = newName;
}

updateEmployee(myWorkmate, "Matt");


console.log(myWorkmate);
