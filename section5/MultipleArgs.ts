
const scrumRole = {
  holdMeeting: false,
  teams: ['Development', 'QA', 'Design'],
}

const productOwnerRole = {
  holdsMeeting: true,
  reportsTo: 'Upper Management'
}

// Generic function with multiple constraints
function mergeRoles<T extends object, G extends object>(arg1: T, arg2: G): T & G {
  return {
    ...arg1,
    ...arg2
  }
}

const mergeBothRoles = mergeRoles(scrumRole, productOwnerRole);
console.log(mergeBothRoles);