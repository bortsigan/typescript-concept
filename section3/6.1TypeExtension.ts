
type SimpleJob = {  
  codingLanguage: string,
  sourceControl: string
}

type ComplicatedJob = SimpleJob & { // mag & raka if mag extend kas types
  hasManyMeetings: boolean | true,
  reportsToBecompleted: string[]
}

let complicatedJob: ComplicatedJob = {
  codingLanguage: 'TS',
  sourceControl: 'Git',
  hasManyMeetings: true,
  reportsToBecompleted: ['hourly', 'daily']
}

type MeetingHolder = {
  meetingMaxLength: number,
  holdMeeting: () => void
}

class ProjectManager implements MeetingHolder {
  meetingMaxLength= 60;
  holdMeeting= () => {
    console.log('Just holding a meeting');
  } 
}
