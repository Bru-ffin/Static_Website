//dark mode button
const toggleDarkness = document.getElementById("toggleDarkness")
function darkMode() {
    var element = document.body
    element.classList.toggle("dark-mode")
}
//toggleDarkness.onclick = darkMode;
//age automation for my "About Me" page 
function setAge() {
    const dob = new Date("12/16/2008");
    const today = new Date();
    var dif = (today - dob);
    var years = Math.floor(dif / 31536000000);
    document.getElementById("Age").innerHTML = years;
}
//automatically changing Oreo's age
function oreoAge() {
    const dob = new Date("6/12/2020");
    const today = new Date();
    var dif = (today - dob);
    var dogyears = Math.floor(dif / 31536000000);
    document.getElementById("Dog-age").innerHTML = dogyears;
}
//ROCK, PAPER, SCISSORS CODE (HANDLE WITH CAUTION!)
//global variables
let gameStart = null;
document.addEventListener("DOMContentLoaded", function () {
    gameStart = document.getElementById("startGame");
    let userChoice = ""
    let computerChose = ""
    let sendOutput = document.getElementById("output")
    //functions for a game of rock, paper, scissors
    function handleOptionClick(option) {
        alert("You chose rock!")
        selectOption(option);
        if (option === "rock") {
            rockChosen();
        }
        else if (option === "paper") {
            paperChosen();
        }
        else if (option === "scissors") {
            scissorsChosen();
        }
    }
    function rockChosen() {
        userChoice = "rock"
    }
    function paperChosen() {
        userChoice = "paper"
    }
    function scissorsChosen() {
        userChoice = "scissors"
    }
    function computerChoice() {
        let gameChoices = ["rock", "paper", "scissors"]
        computerChose = gameChoices[Math.floor(Math.random() * gameChoices.length)]
        sendOutput.innerHTML += "The Computer chose: ", computerChose
    }
    //compares the choices made by the user and computer
    function handsCheck() {
        let result = ""
        if (computerChose === userChoice) {
            result = "draw"
        } else if (
            (computerChose === "paper" && userChoice === "rock") ||
            (computerChose === "rock" && userChoice === "scissors") ||
            (computerChose === "scissors" && userChoice === "paper")
        ) {
            result = "loss";
        } else {
            result = "win";
        }
        sendOutput.innerHTML += "The result was a:", result, "The computer picked: ", computerChose, " You picked:", userChoice;
    }
    gameStart.addEventListener("click", function () {
        computerChoice();
        handsCheck();
    });
    //the user decides whether or not to continue playings
    function continueGame(userInput) {
        if (userInput === "y") {
            return true;
        } else if (userInput === "n") {
            return false;
        }
        return null;
    }
    // const rockButton = document.querySelector('img[data-value="Rock"]');
    // const paperButton = document.querySelector('img[data-value="Paper"]');
    // const scissorsButton = document.querySelector('img[data-value="Scissors"]');
    // const goButton = document.getElementById("startGame");
    // rockButton.addEventListener("click", () => handleOptionClick("Rock"));
    // paperButton.addEventListener("click", () => handleOptionClick("Paper"));
    // scissorsButton.addEventListener("click", () => handleOptionClick("Scissors"));
    // gameStart.addEventListener("click", () => {
    //     computerChoice();
    //     handsCheck();
    // });
    function selectOption(option) {
        const allbuttons = document.querySelectorAll(`input[type="button"]`)
        allbuttons.forEach((button) => button.classList.remove('selected'))
        const clickedButton = document.querySelector(`input[type="button"][value="${option}"]`)
        clickedButton.classList.add('selected')
    };
});
//HANGMAN GAME HAVE CAUTION WHEN CHANGING!
/*
Have the user type a letter into the text box. Once done, they will click the submit button,
If the text box is submitted without an input, send a message asking for an input.
If the text box is submitted with an invalid input, dont run anything, clear their input, and ask for an input once again.
If the input is valid, start the Hangman game, and check if the input is in the word.
If the input is not in the word, add the input to the list of used guesses and incorrect guesses. Then take away a life, redisplay the lives, redisplay the hangman, and continue the game by asking for another input.
(OPTIONAL) have the game forcefully end if the user types "quit"
If the input is in the word, add the input to the lists, used guesses and correct guesses. Then update the hidden word (_____).
Repeat until the user either guesses the word or runs out of lives.
*/
//DRY RUN! ^
//GLOBAL VARIABLES! ↓
// document.getElementById('inputfile')
//     .addEventListener('change', function () {

//         var fr = new FileReader();
//         fr.onload = function () {
//             document.getElementById('output')
//                 .textContent = fr.result;
//         }

//         fr.readAsText(this.files[0]);
//     })
// const fs = require("fs");
// const text = fs.readFileSync("D:/Code/words.txt", "utf-8");
// const textByLine = text.split("\n");
// const letterRegex = /^[a-zA-Z]$/;
//#region hangmanAscii
/* const stages = [
    `
       +---+
       |   |
           |
           |
           |
           |
     =======`,
    `
       +---+
       |   |
       O   |
           |
           |
           |
     =======`,
    `
       +---+
       |   |
       O   |
       |   |
           |
           |
     =======`,
    `
       +---+
       |   |
       O   |
      /|   |
           |
           |
     =======`,
    `
       +---+
       |   |
       O   |
      /|\\  |
           |
           |
     =======`,
    `
       +---+
       |   |
       O   |
      /|\\  |
      /    |
           |    
     =======`,
    `
       +---+
       |   |
       O   |
      /|\\  |
      / \\  |
           |
     =======` ];
*/
//#endregion
// const sendMessage = document.getElementById("output")
// const gameLives = document.getElementById("lives");
// const gameUsedGuesses = document.getElementById("usedGuesses");
// const gameCorrectGuesses = document.getElementById("correctGuesses");
// const gameIncorrectGuesses = document.getElementById("incorrectGuesses");
// const hangman = document.getElementById("hangStart")
// const input = document.getElementById("userInput").value
// let hangDraw = document.getElementById("hangmanDrawing")
// //GLOBAL VARIABLES: KEEP THESE SAFE!    ↑
// function validateInput(input) {
//     if (!letterRegex.test(input)) {
//         return false;
//     };
//     if (input.length !== 1 || !isLetter(input)) {
//         return false;
//     };
//     return true;
// };
// let lives, chosenWord, wordLength, guessedWord, correctGuesses, incorrectGuesses, usedGuesses;

// function initializeGame() {
//     chosenWord = (textByLine[Math.floor(Math.random() * textByLine.length)]).trim().toLowerCase();
//     wordLength = chosenWord.length;
//     guessedWord = "_".repeat(wordLength);
//     lives = 7;
//     correctGuesses = [];
//     incorrectGuesses = [];
//     usedGuesses = [];
// }
// function drawHangman(lives) {
//     const maxLives = 7;
//     const index = maxLives - lives;
//     return stages[index];
// }

// function updateGuessedWord(FchosenWord, letter, FguessedWord) {
//     let newWord = "";
//     for (let i = 0; i < (FchosenWord.length); i++) {

//         if (FchosenWord[i] === letter) {
//             newWord += FchosenWord[i]
//         }
//         else {
//             newWord += FguessedWord[i]
//         }
//     }
//     return newWord

// }
// function inWord(word, letter) {
//     return word.includes(letter)
// }
// function isLetter(str) {
//     return str.length === 1 && str.match(/[a-z]/i);
// }
// function displayGameState() {
//     sendMessage.innerText = guessedWord;
//     gameLives.innerText = lives;
//     gameCorrectGuesses.innerText = correctGuesses.join(", ")
//     gameIncorrectGuesses.innerText = incorrectGuesses.join(", ")
// }
// function playGame() {
//     while (lives > 0 && guessedWord != chosenWord) {
//         displayGameState();
//         // check if the word has been fully guessed
//         if (guessedWord === chosenWord) {
//             sendMessage.innerText = `\nYou Won! The word was: "${chosenWord}".`
//             return
//         }
//         hangDraw.innerText = drawHangman(lives)
//         sendMessage.innerText = guessedWord
//         gameLives.innerText = lives
//         sendMessage = correctGuesses.join(", ")
//         sendMessage = incorrectGuesses.join(", ")

//         // receive input from the user
//         const userInput = input.value.trim().toLowerCase();
//         //validate user input
//         if (!validateInput(userInput)) {
//             continue;
//         }

//         // check if the user already used that input
//         if (usedGuesses.includes(userInput)) {
//             sendMessage.innerText = "You already used that letter! Try again.";
//             continue;
//         } else if (correctGuesses.includes(userInput)) {
//             sendMessage.innerText = "You already guessed that letter correctly! Try again"
//             continue;
//         }
//         if (inWord(chosenWord, userInput)) {
//             correctGuesses.push(userInput)
//             guessedWord = updateGuessedWord(chosenWord, userInput, guessedWord)
//             gameShowWord = guessedWord
//             sendMessage.innerText += `\nCorrect guess! The letter "${userInput}" is in the word.`
//         }
//         else {
//             incorrectGuesses.push(userInput)
//             lives--
//         }
//         incorrectGuesses.push(userInput)
//         gameIncorrectGuesses = incorrectGuesses
//         sendMessage += `\nIncorrect guess! The letter "${userInput}" is not in the word.`
//     }
//     if (guessedWord === chosenWord) {
//         sendMessage += `\nYou Won! The word was: "${chosenWord}".`
//     }
//     else {
//         sendMessage += `\nGame Over! The word was: "${chosenWord}".`
//     }
//     return
// }
// function startNewGame() {
//     while (true) {
//         const playAgain = prompt("Do you want to play again? (y/n) ").toLowerCase();
//         if (playAgain === "y") {
//             initializeGame();
//             playGame();
//             usedGuesses = []
//             return startNewGame();
//         } else {
//             sendMessage.innerText = "Thank you for playing Hangman!";
//             break;
//         }
//     }

// }
// hangman.addEventListener("click", function (e) {
//     e.preventDefault
//     initializeGame();
//     playGame();
//     startNewGame();
//     const userInput = input.value;
//     const addGuess = document.createElement("li");
//     addGuess.innerText = userInput;
//     gameUsedGuesses.append(addGuess);
//     input.value = "";
// })
//END OF HANGMAN CODE!
//Automatic Chess.com rating updater
function setBestRating() {
    const req = new XMLHttpRequest();
    req.onload = function () {
        console.log("Success!")
        const data = JSON.parse(this.responseText)
        console.log(data.chess_blitz.best.rating)
        document.getElementById("bestBlitz").innerHTML = data.chess_blitz.best.rating
        document.getElementById("bestRapid").innerHTML = data.chess_rapid.best.rating
    }
    req.onerror = function () {
        console.log("Error!")
        console.log(this)
    }
    req.open("GET", "https://api.chess.com/pub/player/bruffin/stats");
    req.send();

};
