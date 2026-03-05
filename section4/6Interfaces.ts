interface HRManager {
  getAllSalaries(): number[];
}

interface ScrumMaster {
  holdSprintMeeting(): void;
}


class SwissArmyKnife implements HRManager, ScrumMaster {
  getAllSalaries(): number[] {
    return [];
  }

  holdSprintMeeting(): void {
    console.log("Sprint meeting held.");
  }
}


class Project {
  name: string;
  budget: number;
  scrumMaster: ScrumMaster;

  constructor(name: string, budget: number, scrumMaster: ScrumMaster) {
    this.name = name;
    this.budget = budget;
    this.scrumMaster = scrumMaster;
  }

  holdSprintMeeting(): void {
    this.scrumMaster.holdSprintMeeting();
  }
}

const superManager = new SwissArmyKnife();
const basicProject = new Project("Basic Project", 10000, superManager);
basicProject.holdSprintMeeting();
