interface SimpleJob {
  codingLanguage: string,
  sourceControl: string
}

interface ComplicatedJob extends SimpleJob {
  hasManyMeetings: boolean | true,
  reportsToBeCompleted: string[]
}

let complicatedJob: ComplicatedJob = {
  codingLanguage: 'TS',
  sourceControl: 'Git',
  hasManyMeetings: true,
  reportsToBeCompleted: ['hourly', 'daily']
}

/** [start] Interface declaration merging */
interface MeetingHolder {
  meetingMaxLength: number,
  holdMeeting: () => void
} 

interface MeetingHolder {
  endMeeting: () => void
}
/** [end] Interface declaration merging */

class ProjectManager implements MeetingHolder {
  meetingMaxLength = 60;
  holdMeeting = () => {
    console.log('Just holding a meeting');
  } 
  endMeeting = () => {
    console.log('Meeting ended');
  }
}