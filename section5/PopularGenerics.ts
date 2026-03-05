const names: string[] = ["Alice", "Bob", "Charlie"];
const arrNames: Array<string> = ["David", "Eve", "Frank"];

type Employee = {
  name: string;
  role: string;
}

async function getEmployees<T>(url: string): Promise<T[]> {
  const result = await fetch(url);
  return await result.json();
}

async function wrapper() {
  const employees = await getEmployees<Employee>("https://example.com/employees");
  
  console.log(employees);
}

console.log(wrapper());