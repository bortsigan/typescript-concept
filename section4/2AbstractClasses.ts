abstract class Project {
  constructor(public name: string, public budget: number) {
    this.name = name;
    this.budget = budget;
  }

  printBudget(): void {
    console.log(`Project ${this.name}: $${this.budget}`);
  }

  abstract makeDelivery(): void ;
}

class AIProject extends Project {
  override makeDelivery(): void {
    console.log(`Delivering AI model for project ${this.name}`);
  }
}

const aiProject = new AIProject("AI Development", 200000);
aiProject.printBudget();
aiProject.makeDelivery();