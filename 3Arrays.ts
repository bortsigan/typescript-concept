export {}
// Arrays
const duties: string[] = ['write code'];

duties.push('review code');
duties.map(duty => {
  console.log(duty.toUpperCase())
});

// Typules
let role: [number, string] = [1, 'Admin'];
role = [2, 'User']; 

console.log('Roles: ', role);