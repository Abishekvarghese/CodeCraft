let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  let resultText = "";

  if (userChoice === computerChoice) {
    resultText = "It's a tie 😐";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    userScore++;
    resultText = "You win! 🎉";
  } else {
    computerScore++;
    resultText = "Computer wins 😢";
  }

  document.getElementById("userScore").textContent = userScore;
  document.getElementById("computerScore").textContent = computerScore;

  document.getElementById("result").textContent =
    `You chose ${userChoice}, computer chose ${computerChoice}. ${resultText}`;
}
