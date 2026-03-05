type Manager = {
  team?: {
    scrumMaster?: {
      holdScrumMeeting: () => void
    }
  }
}


let manage = (manager: Manager) => {
  manager.team?.scrumMaster?.holdScrumMeeting()
}

manage({
  team: {}
})
