let getSalaryFromExternalService = (salary: string): unknown => {
  return JSON.parse(salary);
}


let sweldo = (getSalaryFromExternalService('1312'));


if (typeof sweldo === 'number') {
  sweldo++;
}

if (typeof sweldo === 'string') {
  sweldo.includes('$');
}

if (typeof sweldo=== 'string' || typeof sweldo === 'number') {
  sweldo.valueOf();
}

if (sweldo 
    && typeof sweldo === 'object' 
    && 'history' in sweldo 
    && Array.isArray(sweldo.history)
) {
  sweldo.history.push(1000);
}

console.log(sweldo);