const prompt = require('prompt-sync')()
let gameChoices = ["rock", "paper", "scissors"]
function badInput(choices, userChoice) {
    return !choices.includes(userChoice)
}

function handsCheck(computerChoice, userChoice) {
    let result = ""
    if (computerChoice === userChoice) {
        result = "draw"
    } else if (
        (computerChoice === "paper" && userChoice === "rock") ||
        (computerChoice === "rock" && userChoice === "scissors") ||
        (computerChoice === "scissors" && userChoice === "paper")
    ) {
        result = "loss";
    } else {
        result = "win";
    }
    return result;
}

function continueGame(userInput) {
    if (userInput === "y") {
        return true;
    } else if (userInput === "n") {
        return false;
    }
    return null;
}

let playOn = true
while (playOn) {
    let computerChoice = gameChoices[Math.floor(Math.random() * gameChoices.length)]
    let userChoice = prompt("Please pick rock, paper, or scissors: ").toLowerCase()
    if (badInput(gameChoices, userChoice)) {
        console.log("Invalid input. Try again.")
        continue
    }
    console.log(`You picked ${userChoice}.`)
    console.log(`The computer picked ${computerChoice}.`)
    console.log(handsCheck(computerChoice, userChoice))
    let pursue = prompt("Do you want to play on? y/n: ").toLowerCase()
    while (continueGame(pursue) === null) {
        console.log("Invalid answer. Please type 'y' for yes or 'n' for no.")
        pursue = prompt("Do you want to play on? y/n: ").toLowerCase()
    }
    playOn = continueGame(pursue)
    if (playOn) {
        console.log("Continuing game...")
    } else {
        console.log("Shutting down...")
    }
}
