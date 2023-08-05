/*
dry run

pick a random word from the file using an index

replace the letters in the word with _'s

if the guessed letter is incorrect, take away a life

if the guessed letter is correct, replace  _'s with the letter

the game will run until the player loses all their lives or guesses the word

if a past guess is guessed again, nothing will happen and no lives will be lost

show previously used letters

BONUS: draw a hangman picture
-------------------------------------------------------------------------
Variables:
chosenWord is the randomly picked word from the array
    (this will often be passed to a function using a parameter)

guessedWord is the combination of underscores and guessed correctly letters

lives is the number of incorrect guesses left

textByLine is an array of the words

correctGuesses is the list of correctly guessed letters from the user

incorrectGuesses is the list of incorrectly guessed letters from the user
*/
const prompt = require('prompt-sync')();
const fs = require("fs");
const text = fs.readFileSync("D:/Code/words.txt", "utf-8");
const textByLine = text.split("\n")
const letterRegex = /^[a-zA-Z]$/;
const stages = [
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
     =======`
];
function validateInput(input) {
    if (!letterRegex.test(input)) {
        console.log("That's not a valid input. Please try again.");
        return false;
    }
    if (input.length !== 1 || !isLetter(input)) {
        console.log("Invalid input. Please enter a single letter.");
        return false;
    }
    return true;
}
let lives, chosenWord, wordLength, guessedWord, correctGuesses, incorrectGuesses, usedGuesses;

function initializeGame() {
    chosenWord = (textByLine[Math.floor(Math.random() * textByLine.length)]).trim().toLowerCase();
    wordLength = chosenWord.length;
    guessedWord = "_".repeat(wordLength);
    lives = 7;
    correctGuesses = [];
    incorrectGuesses = [];
    usedGuesses = [];
}
function drawHangman(lives) {
    const maxLives = 7;
    const index = maxLives - lives;
    return stages[index];
}

function updateGuessedWord(FchosenWord, letter, FguessedWord) {
    let newWord = "";
    for (let i = 0; i < (FchosenWord.length); i++) {

        if (FchosenWord[i] === letter) {
            newWord += FchosenWord[i]
            //console.log(FchosenWord[i])
        }
        else {
            newWord += FguessedWord[i]
            //console.log(FguessedWord[i])
        }
    }
    return newWord

}
function inWord(word, letter) {
    return word.includes(letter)
}
function isLetter(str) {
    return str.length === 1 && str.match(/[a-z]/i);
}
function playGame() {
    while (lives > 0 && guessedWord != chosenWord) {
        // check if the word has been fully guessed
        if (guessedWord === chosenWord) {
            console.log(`You Won! The word you guessed was: "${chosenWord}".`)
            return
        }
        console.log(drawHangman(lives))
        console.log(`Word: ${guessedWord}`)
        console.log(`Lives left: ${lives}`)
        console.log(`Correct guesses: ${correctGuesses.join(", ")}`)
        console.log(`Incorrect guesses: ${incorrectGuesses.join(", ")}`)

        // receive input from the user
        let userInput = prompt("Please enter a letter: ").toLowerCase();
        if (!validateInput(userInput)) {
            continue;
        }
        // state what the user inputted
        console.log(`You picked: ${userInput}`);

        // check if the user already used that input
        if (usedGuesses.includes(userInput)) {
            console.log("You already used that letter! Try again.");
            continue;
        } else if (correctGuesses.includes(userInput)) {
            console.log("You already guessed that letter correctly! Try again.");
            continue;
        }
        if (inWord(chosenWord, userInput)) {
            correctGuesses.push(userInput)
            guessedWord = updateGuessedWord(chosenWord, userInput, guessedWord)
            console.log(`Correct guess! The letter "${userInput}" is in the word.`)
        }
        else {
            incorrectGuesses.push(userInput)
            lives--
        }
        usedGuesses.push(userInput)
        console.log(`Incorrect guess! The letter "${userInput}" is not in the word.`)
    }
    if (guessedWord === chosenWord) {
        console.log(`You Won! The word you guessed was: "${chosenWord}".`)
    }
    else {
        console.log(`Game Over! The word was: "${chosenWord}".`)
    }
    return
}
function startNewGame() {
    while (true) {
        const playAgain = prompt("Do you want to play again? (y/n) ").toLowerCase();
        if (playAgain === "y") {
            initializeGame();
            playGame();
            usedGuesses = []
            return startNewGame();
        } else {
            console.log("Thank you for playing Hangman!");
            break;
        }
    }

}
// Start the first game
initializeGame();
playGame();
startNewGame();

//displayHiddenWord("he__o")
/*while (lives > 0) {
    console.log(`The word is ${chosenWord.length} letters long. Try to guess it: `)
    userGuess = rl.question("")
}
*/
//console.log(inWord("happy", "y"))