

class CompanyFounder {
  giveLongSpeechAboutCompanyPast() {
    console.log("Our company was founded in a small garage...");
  }
}

class CompanyCEO {
  giveLongSpeechAboutFuture() {
    console.log("Our vision for the future is bright and full of opportunities...");
  }
}

type LongSpeechGiver = CompanyFounder | CompanyCEO;

let deliverSpeech = (speaker: LongSpeechGiver) => {
  if (speaker instanceof CompanyFounder) {
    speaker.giveLongSpeechAboutCompanyPast();
  }
  if (speaker instanceof CompanyCEO) {
    speaker.giveLongSpeechAboutFuture();
  }
}

deliverSpeech(new CompanyFounder());
deliverSpeech(new CompanyCEO());