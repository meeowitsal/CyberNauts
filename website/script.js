
"use strict";

// CyberNauts: Digital Detective Academy
// Interactive detective games will be added here.

console.log("CyberNauts website loaded successfully!");

// Case 001 - Check the detective's answer

function checkAnswer(isCorrect) {

  const feedback = document.getElementById("case-feedback");

  if (isCorrect) {

    feedback.textContent =
      "Case solved! Excellent detective work! " +
      "Sally should ask a trusted adult for help, " +
      "create strong and unique passwords, " +
      "and keep them private.";

  } else {

    feedback.textContent =
      "Not quite, Detective! Remember Sally's three clues. " +
      "Her password was easy to guess, reused, " +
      "and shared with friends. Try again!";

  }
}

// Case 002 - Track SLAM evidence

const slamClues = document.querySelectorAll(".slam-clue");

function markInvestigated(clue) {

  clue.classList.add("investigated");

  const status = clue.querySelector(".clue-status");

  status.textContent = "✓ Investigated";
  unlockSlamChallenge();
}

slamClues.forEach(function(clue) {

  clue.addEventListener("toggle", function() {

    if (clue.open) {

      markInvestigated(clue);

    }

  });

});
// Case 002 - Unlock the final challenge

function unlockSlamChallenge() {

  const investigated = document.querySelectorAll(
    ".slam-clue.investigated"
  );

  if (investigated.length === 4) {

    document.getElementById("slam-locked").hidden = true;

    document.getElementById("slam-unlocked").hidden = false;

  }
}


// Case 002 - Check the detective's answer

// Case 002 - Check the detective's answer

function checkSlamAnswer(isCorrect) {

  const feedback = document.getElementById("slam-feedback");

  const caseClosed = document.getElementById("slam-case-closed");

  if (isCorrect) {

    feedback.textContent =
      "🏆 Case solved! Excellent detective work! " +
      "You used the SLAM method to help Oliver " +
      "recognize a phishing scam and protect his account!";

    caseClosed.hidden = false;

  } else {

    feedback.textContent =
      "Not quite, Detective! Think about the clues " +
      "you discovered. Oliver doesn't know who sent " +
      "the message, and he never entered a contest. " +
      "Try again!";

    caseClosed.hidden = true;

  }
}


// Case 002 - Restart the investigation

function restartInvestigation() {

  slamClues.forEach(function(clue) {

    clue.open = false;

    clue.classList.remove("investigated");

    clue.querySelector(".clue-status").textContent =
      "Click to examine evidence";

  });

  document.getElementById("slam-locked").hidden = false;

  document.getElementById("slam-unlocked").hidden = true;

  document.getElementById("slam-feedback").textContent = "";
  document.getElementById("slam-case-closed").hidden = true;

  document.getElementById("slam-investigation")
    .scrollIntoView({ behavior: "auto" });

}

// Case 003 - Privacy Mystery Answer Feedback

function checkPrivacyAnswer(isCorrect) {

  const feedback = document.getElementById("privacy-feedback");

  if (isCorrect) {

    feedback.textContent =
      "Case solved! Excellent detective work! " +
      "Harper can still enjoy sharing her favorite " +
      "games while keeping her personal information " +
      "private. You helped her make a safer choice!";

  } else {

    feedback.textContent =
      "Not quite, Detective! Remember what you " +
      "discovered about Harper's personal information " +
      "and who could see her profile. Try again!";

  }

}