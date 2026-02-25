

const rejectionKeywords = [
  // Classic phrases
  "unfortunately",
  "we regret to inform you",
  "after careful consideration",
  "we have decided to move forward with other candidates",
  "we decided to move forward with other candidates",
  "not be moving forward with your application",
  "not moving forward with your candidacy",
  "other candidates whose skills and experience",
  "we will not be proceeding",
  "we have decided not to proceed",
  "decided to pursue other candidates",
  "not selected for further consideration",
  "we regret",

  // Softer phrases
  "while your background is impressive",
  "while we were impressed by your background",
  "there were many qualified candidates",
  "we had a very strong pool of applicants",
  "we are unable to offer you a position",
  "will not be offering you the role",
  "we have decided to go in a different direction",

  // Specific stages
  "will not be inviting you to an interview",
  "will not be scheduling an interview",
  "we have filled the position",
  "the position has been filled",
  "we have concluded our search"
];

let lastPlayedTime = 0;

function checkEmail(text) {
  if (!text) return;
  const lowerText = text.toLowerCase();

  // Additional sanity check: does it look like there is enough text?
  if (lowerText.length < 50) return;

  let isRejection = false;
  for (const keyword of rejectionKeywords) {
    if (lowerText.includes(keyword)) {
      isRejection = true;
      break;
    }
  }

  if (isRejection) {
    const now = Date.now();
    // Only play the sound at most once every 10 seconds to avoid spamming
    if (now - lastPlayedTime > 10000) {
      lastPlayedTime = now;
      playAlertSound();
    }
  }
}

function playAlertSound() {
  try {
    const audioUrl = chrome.runtime.getURL("fahhhhh.mp3");
    if (!audioUrl) return;
    const audio = new Audio(audioUrl);
    // Setting volume higher if possible, though defaults to 1
    audio.volume = 1.0;
    audio.play().catch(e => console.error("Sound play blocked or failed: ", e));
    console.log("Rejection detected! Playing FAAAAH!");
  } catch (e) {
    console.error("Failed to setup audio", e);
  }
}

// Periodically check the page text instead of relying on DOM mutations,
// because Gmail's DOM changes too frequently and was blocking the previous observer.
setInterval(() => {
  // Check if an email is actively open. 
  // .hx is the class for the email thread container in the main view
  // .a3s is the class for the actual message body
  const openEmailContainers = document.querySelectorAll('.hx, .a3s');

  if (openEmailContainers.length > 0) {
    // Only check the text within the email containers to avoid false positives 
    // from the rest of the UI, but check all of them to get full context
    let fullEmailText = "";
    openEmailContainers.forEach(container => {
      fullEmailText += container.innerText + "\n";
    });

    if (fullEmailText) {
      checkEmail(fullEmailText);
    }
  }
}, 2000); // Check every 2 seconds

console.log("Rejection Sound Player loaded and observing page.");
