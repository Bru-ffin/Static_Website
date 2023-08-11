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
const hangmanWords = ["apple", "oreo", "bonnet", "water", "mouse", "keyboard", "office", "flower", "outfit", "money", "animal", "roster", "fluent", "piano", "sausage", "bagel", "custard", "ketchup", "pickle", "underground", "bottle", "coal", "magma", "volcano", "chalkboard", "speaker", "table", "rational", "computer", "volume", "globe", "string", "bear", "tablet", "tissues", "carpet", "railway", "doorknob", "pencil",]
const letterRegex = /^[a-zA-Z]$/;
//GLOBAL VARIABLES: KEEP THESE SAFE!    ↑
function validateInput(input) {
    if (!letterRegex.test(input)) {
        return false;
    };
    if (input.length !== 1 || !isLetter(input)) {
        return false;
    };
    return true;
};
let lives, chosenWord, wordLength, guessedWord, correctGuesses, incorrectGuesses, usedGuesses;
let result = "playing";
//sets the value for all necessary variables and create the underscores
function initializeGame() {
    chosenWord = (hangmanWords[Math.floor(Math.random() * hangmanWords.length)]).trim().toLowerCase();
    wordLength = chosenWord.length;
    guessedWord = "_".repeat(wordLength).split('').join(' ');
    console.log(`setting ${guessedWord}...`)
    document.getElementById("guessedWord").innerHTML = guessedWord
    lives = 7;
    document.getElementById("lives").innerHTML = lives
    usedGuesses = [];
    document.getElementById("usedGuesses").innerHTML = usedGuesses
    correctGuesses = [];
    document.getElementById("correctGuesses").innerHTML = correctGuesses
    incorrectGuesses = [];
    document.getElementById("incorrectGuesses").innerHTML = incorrectGuesses
}
//indexes hangman images
function hangImage(lives) {
    const index = lives;
    document.getElementById("hangmanImage").src = `hangman${index}.png`
}
//updates guessed word using the actual word, guessed letter, and current state of the word
function updateGuessedWord(chosenWord, letter, guessedWord) {
    let newWord = "";
    console.log("User letter recieved by function ", letter);
    console.log(document.getElementById("guessedWord"));
    for (let i = 0; i < (chosenWord.length); i++) {
        //console.log(`Original guessedWord: ${guessedWord}`)
        if (chosenWord[i] === letter) {
            newWord += chosenWord[i]
            //console.log(`adding ${chosenWord[i]} (from chosenWord)`)
        }
        else {
            if (guessedWord[i] == " " || guessedWord[i] == undefined) {
                console.log("something ain't right", letter)
                guessedWord[i] = "_"
                newWord += guessedWord[i]
            }
            else {
                newWord += guessedWord[i]
                //console.log(`adding ${guessedWord[i]} (from guessedWord 2nd else)`)
            }
        }
        console.log(`New guessedWord: ${guessedWord}`)
    }
    return newWord
}
//checks for letter in the word
function inWord(chosenWord, letter) {
    return chosenWord.includes(letter)
}
//checks if input is letter
function isLetter(str) {
    return str.length === 1 && str.match(/[a-z]/i);
}
//displays the game
function displayGameState() {
    document.getElementById("correctGuesses").innerHTML = "<li>" + correctGuesses.join(", ")
    document.getElementById("incorrectGuesses").innerHTML = "<li>" + incorrectGuesses.join(", ")
}
function playGame() {
    const userInput = document.getElementById("userInput").value.trim().toLowerCase();
    if (!validateInput(userInput)) {
        document.getElementById("output").innerHTML = "Please enter a valid input."
        return;
    }
    if (!usedGuesses) usedGuesses = [];
    if (!correctGuesses) correctGuesses = [];
    if (!incorrectGuesses) incorrectGuesses = [];
    if (usedGuesses.includes(userInput)) {
        document.getElementById("output").innerHTML = "You already used that letter."
        return;
    }
    usedGuesses.push(userInput)
    console.log(chosenWord)
    if (inWord(chosenWord, userInput)) {
        correctGuesses.push(userInput);
        console.log("updating guessed word", userInput.length)
        updateGuessedWord(chosenWord, userInput, guessedWord);
        //document.getElementById("guessedWord").innerHTML = guessedWord
        document.getElementById("output").innerHTML = `Correct guess! The letter "${userInput}" is in the word.`
    }
    else {
        incorrectGuesses.push(userInput);
        lives--;
        document.getElementById("output").innerHTML = `Incorrect guess! The letter "${userInput}" is not in the word.`
    }
    document.getElementById("lives").innerHTML = lives;
    displayGameState();
    hangImage(lives);
    if (lives <= 0) {
        endGame("lose");
    }
    else if (guessedWord === chosenWord) {
        endGame("win")
    }
};
function startNewGame() {
    const playAgain = prompt("Do you want to play again? (y/n) ");
    if (playAgain === null) {
        document.getElementById("output").innerHTML = "Thank you for playing Hangman!";
    }
    else if (playAgain.toLowerCase() === "y") {
        initializeGame();
        playGame();
        usedGuesses = []
        return startNewGame();
    }
    else {
        document.getElementById("output").innerHTML = "Thank you for playing Hangman!";
    }
}
function endGame(result) {
    if (result === "win") {
        document.getElementById("output").innerHTML = `Victory! You guessed the word: "${chosenWord}".`
    }
    else if (result === "lose") {
        document.getElementById("output").innerHTML = `Game Over! The word was: "${chosenWord}".`
    }
}
document.addEventListener("DOMContentLoaded", () => {
    initializeGame();
    playGame();
    const startButton = document.getElementById("start")
    const userInput = document.getElementById("userInput")
    startButton.addEventListener("click", () => {
        console.log("I worked!")
        if (lives === 0 || result === "win") {
            initializeGame();
            playGame();
        }
        else {
            playGame();
            document.getElementById("userInput").value = ""
        }
    });
    userInput.addEventListener("keyup", (event) => {
        if (event.key === "Enter") {
            playGame();
            document.getElementById("userInput").value = ""
        }
    })
});
