class Project {
  protected name: string;
  private budget: number;

  constructor(name: string, budget: number) {
    this.name = name;
    this.budget = budget;
  }

  printBudget(): void {
    console.log(`Project ${this.name}: $${this.budget}`);
  }
}

class ClassifiedProject extends Project {

  classificationLevel: 1 | 2 | 3; 

  constructor(classificationLevel: 1 | 2 | 3) {
    super('Classified', 10000000);
    this.classificationLevel = classificationLevel;
  } 

  // overriding the printBudget method
  // @ts-ignore
  override printBudget(): void {
    console.log(`The budget is scret and classified at level ${this.name}`);
  }
}

const classifiedProject = new ClassifiedProject(2);
classifiedProject.printBudget();

const project = new Project("New Gig", 5000);
(project as any).name = "Hacked Name"; // Bypass access modifier
project.printBudget();



