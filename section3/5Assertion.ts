type SimpleJob = {
  codingLanguage: string,
  sourceControl: string
}

type ComplicatedJob = {
  codingLanguage: string,
  sourceControl: string,
  hasManyMeetings: boolean | true,
  reportsToBeCompleted: string[]
}

type QaJob = {
  scriptingLanguage: string,
  hasAutomatedTests: boolean | true
}

let simpleJob: SimpleJob = { codingLanguage: 'TS', sourceControl: 'Git' };

let complicatedJob: ComplicatedJob = {
  codingLanguage: 'TS',
  sourceControl: 'Git',
  hasManyMeetings: true,
  reportsToBeCompleted: ['Hourly', 'Daily']
};

let qaJob: QaJob = { scriptingLanguage: 'Python', hasAutomatedTests: true };

simpleJob = complicatedJob;
complicatedJob = simpleJob as ComplicatedJob; // unsafe assertion
complicatedJob = qaJob as unknown as ComplicatedJob; // very unsafe assertion


// same meaning:
complicatedJob = <ComplicatedJob>simpleJob; // unsafe assertion
complicatedJob = <ComplicatedJob><unknown>qaJob; // very unsafe assertion

const complicatedJobMadeInSteps = {} as ComplicatedJob;
complicatedJobMadeInSteps.codingLanguage = 'NestJS';
complicatedJobMadeInSteps.sourceControl = 'Git';
complicatedJobMadeInSteps.hasManyMeetings = true;
complicatedJobMadeInSteps.reportsToBeCompleted = ['Weekly', 'Monthly'];

console.log(complicatedJobMadeInSteps);
