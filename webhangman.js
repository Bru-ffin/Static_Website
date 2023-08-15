const hangmanWords = ['apple', 'oreo', 'bonnet', 'water', 'mouse', 'keyboard', 'office', 'flower', 'outfit', 'money', 'animal', 'roster', 'fluent', 'piano', 'sausage', 'bagel', 'custard', 'ketchup', 'pickle', 'underground', 'bottle', 'coal', 'magma', 'volcano', 'chalkboard', 'speaker', 'table', 'rational', 'computer', 'volume', 'globe', 'string', 'bear', 'tablet', 'tissues', 'carpet', 'railway', 'doorknob', 'pencil', 'bruptly', 'absurd', 'abyss', 'affix', 'askew', 'avenue', 'awkward', 'axiom', 'azure', 'bagpipes', 'bandwagon', 'banjo', 'bayou', 'beekeeper', 'bikini', 'blitz', 'blizzard', 'boggle', 'bookworm', 'boxcar', 'boxful', 'buckaroo', 'buffalo', 'buffoon', 'buxom', 'buzzard', 'buzzing', 'buzzwords', 'caliph', 'cobweb', 'cockiness', 'croquet', 'crypt', 'curacao', 'cycle', 'daiquiri', 'dirndl', 'disavow', 'dizzying', 'duplex', 'dwarves', 'embezzle', 'equip', 'espionage', 'euouae', 'exodus', 'faking', 'fishhook', 'fixable', 'fjord', 'flapjack', 'flopping', 'fluffiness', 'flyby', 'foxglove', 'frazzled', 'frizzled', 'fuchsia', 'funny', 'gabby', 'galaxy', 'galvanize', 'gazebo', 'giaour', 'gizmo', 'glowworm', 'glyph', 'gnarly', 'gnostic', 'gossip', 'grogginess', 'haiku', 'haphazard', 'hyphen', 'iatrogenic', 'icebox', 'injury', 'ivory', 'ivy', 'jackpot', 'jaundice', 'jawbreaker', 'jaywalk', 'jazziest', 'jazzy', 'jelly', 'jigsaw', 'jinx', 'jiujitsu', 'jockey', 'jogging', 'joking', 'jovial', 'joyful', 'juicy', 'jukebox', 'jumbo', 'kayak', 'kazoo', 'keyhole', 'khaki', 'kilobyte', 'kiosk', 'kitsch', 'kiwifruit', 'klutz', 'knapsack', 'larynx', 'lengths', 'lucky', 'luxury', 'lymph', 'marquis', 'matrix', 'megahertz', 'microwave', 'mnemonic', 'mystify', 'naphtha', 'nightclub', 'nowadays', 'numbskull', 'nymph', 'onyx', 'ovary', 'oxidize', 'oxygen', 'pajama', 'peekaboo', 'phlegm', 'pixel', 'pizazz', 'pneumonia', 'polka', 'pshaw', 'psyche', 'puppy', 'puzzling', 'quartz', 'queue', 'quips', 'quixotic', 'quiz', 'quizzes',
    'quorum', 'razzmatazz', 'rhubarb', 'rhythm', 'rickshaw', 'schnapps', 'scratch', 'shiv', 'snazzy', 'sphinx', 'spritz', 'squawk', 'staff', 'strength', 'strengths', 'stretch', 'stronghold', 'stymied', 'subway', 'swivel', 'syndrome', 'thriftless', 'thumbscrew', 'topaz', 'transcript', 'transgress', 'transplant', 'triphthong', 'twelfth', 'twelfths', 'unknown', 'unworthy', 'unzip', 'uptown', 'vaporize', 'vixen', 'vodka', 'voodoo', 'vortex', 'voyeurism', 'walkway', 'waltz', 'wave', 'wavy', 'waxy', 'wellspring', 'wheezy', 'whiskey', 'whizzing', 'whomever', 'wimpy', 'witchcraft', 'wizard', 'woozy', 'wristwatch', 'wyvern', 'xylophone', 'yachtsman', 'yippee', 'yoked', 'youthful', 'yummy', 'zephyr', 'zigzag', 'zigzagging', 'zilch', 'zipper', 'zodiac', 'zomb',];
const acceptedKeys = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',];
const letterRegex = /^[a-zA-Z]$/;
//GLOBAL VARIABLES: KEEP THESE SAFE!    ↑
function buildKeyboard() {
    const rows = {
        one: ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
        two: ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
        three: ["Z", "X", "C", "V", "B", "N", "M"]
    }
    const keyboardDiv = document.getElementById("keyboard");
    Object.entries(rows).forEach(([row, letters]) => {
        const rowDiv = document.createElement("div");
        rowDiv.classList.add("row", row, "d-flex", "justify-content-center");
        letters.forEach(letter => {
            const keyButton = document.createElement("button");
            keyButton.disabled = false;
            keyButton.addEventListener('click', clickEventListener);
            keyButton.setAttribute("id", letter.toLowerCase());
            keyButton.classList.add("keyboard-button", "rounded");
            keyButton.textContent = letter;
            rowDiv.appendChild(keyButton);
        })
        keyboardDiv.appendChild(rowDiv);
    })
}
document.getElementsByClassName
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
let result = 'playing';
// function seconds(num) {
//     num = num / 1000
//     return num;
// }
//sets the value for all necessary variables and create the underscores
function keyDownEventListener(e) {
    e.preventDefault();
    if (acceptedKeys.includes(String(e.key))) {
        const btn = document.getElementById(String(e.key))
        btn.classList.add("active")
        btn.setAttribute("aria-pressed", "true")
        //btn.click()
        //moved the click to KeyUp. Dirty way to hard set css for button down and up
    }
}
function keyUpEventListener(e) {
    e.preventDefault();
    if (acceptedKeys.includes(String(e.key))) {
        const btn = document.getElementById(String(e.key))
        btn.classList.remove("active")
        btn.setAttribute("aria-pressed", "false")
        btn.click()
    }
}
function clickEventListener() {
    // this.classList.add("active")
    this.setAttribute("aria-pressed", "true")
    playGame(String(this.innerHTML).toLowerCase());
    document.getElementById(String(this.innerHTML).toLowerCase()).classList.add("key-used")
    //console.log(String(this.innerHTML).toLowerCase())
}
function initializeGame() {
    buildKeyboard();
    document.addEventListener("keydown", keyDownEventListener);
    document.addEventListener("keyup", keyUpEventListener);
    chosenWord = (hangmanWords[Math.floor(Math.random() * hangmanWords.length)]).trim().toLowerCase();
    wordLength = chosenWord.length;
    guessedWord = '_'.repeat(wordLength);
    displayGameState();
    lives = 7;
    document.getElementById('lives').innerHTML = lives;
    usedGuesses = [];
    correctGuesses = [];
    document.getElementById('correctGuesses').innerHTML = correctGuesses;
    incorrectGuesses = [];
    document.getElementById('incorrectGuesses').innerHTML = incorrectGuesses;
}
//indexes hangman images
function hangImage(lives) {
    const index = lives;
    document.getElementById('hangmanImage').src = `hangman${index}.png`
}
//updates guessed word using the actual word, guessed letter, and current state of the word
function updateGuessedWord(fchosenWord, letter, fguessedWord) {
    //the letter is somewhere in the guessed word. Replace the '_' at appropriate location 
    // in the guessedword span with the letter where it belongs
    let newWord = '';
    for (let i = 0; i < (fchosenWord.length); i++) {
        if (fchosenWord[i] === letter) {
            newWord += letter;
        }
        else {
            newWord += fguessedWord[i];
        };
        guessedWord = newWord;
    };
    return newWord;
}
//checks for letter in the word
function inWord(fchosenWord, letter) {
    return fchosenWord.indexOf(letter) !== -1;
}
//checks if input is letter
function isLetter(str) {
    return str.length === 1 && str.match(/[a-z]/i);
}
//displays the game
function displayGameState() {
    // creates a <table> element and a <tbody> element
    const tbl = document.createElement('table');
    const tblBody = document.createElement('tbody');
    const row = document.createElement('tr');
    for (let i = 0; i < chosenWord.length; i++) {
        const cell = document.createElement('td');
        cell.setAttribute('class', 'lettertable')
        if (chosenWord[i] === guessedWord[i]) {
            const cellText = document.createTextNode(`${chosenWord[i]}`);
            cell.appendChild(cellText)
        }
        row.appendChild(cell)
        //create cell
        //creates text for cell
    }
    //add row and its contents to table body
    tblBody.appendChild(row);
    //add tbody to table
    tbl.appendChild(tblBody);
    //append table to span
    //get replacechild to work instead of appendchild because we want one table with all the updated letters instead of multiple tables
    const wordContainer = document.getElementById('word');
    if (wordContainer.firstChild) {
        wordContainer.replaceChild(tbl, wordContainer.firstChild);
    }
    else {
        wordContainer.appendChild(tbl);
    }
    tbl.setAttribute('class', 'wordtable');
}
function playGame(input) {
    if (!validateInput(input)) {
        document.getElementById('output').innerHTML = 'Please enter a valid input.'
        return;
    }
    if (!usedGuesses) usedGuesses = [];
    if (!correctGuesses) correctGuesses = [];
    if (!incorrectGuesses) incorrectGuesses = [];
    if (usedGuesses.includes(input)) {
        document.getElementById('output').innerHTML = 'You already used that letter.'
        return;
    }
    usedGuesses.push(input)
    if (inWord(chosenWord, input)) {
        correctGuesses.push(input);
        updateGuessedWord(chosenWord, input, guessedWord);
        document.getElementById('output').innerHTML = `Correct guess! The letter ${input} is in the word.`
    }
    else {
        incorrectGuesses.push(input);
        lives--;
        document.getElementById('output').innerHTML = `Incorrect guess! The letter ${input} is not in the word.`
    }
    document.getElementById('lives').innerHTML = lives;
    displayGameState();
    document.getElementById('correctGuesses').innerHTML = correctGuesses.join(', ')
    document.getElementById('incorrectGuesses').innerHTML = incorrectGuesses.join(', ')
    hangImage(lives);
    if (lives <= 0) {
        endGame('lose')
        disableKeyboardButtons();
    }
    else if (guessedWord === chosenWord) {
        endGame('win');
    }
};
function disableKeyboardButtons() {
    const keyboardButtons = document.querySelectorAll('.keyboard-button');
    keyboardButtons.forEach(button => {
        button.disabled = true;
    })
}
function startNewGame() {
    const playAgain = prompt('Do you want to play again? (y/n) ');
    if (playAgain === null) {
        document.getElementById('output').innerHTML = 'Thank you for playing Hangman!';
    }
    else if (playAgain.toLowerCase() === 'y') {
        initializeGame();
        playGame();
        usedGuesses = []
        return startNewGame();
    }
    else {
        document.getElementById('output').innerHTML = 'Thank you for playing Hangman!';
    }
}
function endGame(result) {
    if (result === 'win') {
        document.getElementById('output').innerHTML = `Victory! You guessed the word ${chosenWord}.`
    }
    else if (result === 'lose') {
        document.getElementById('output').innerHTML = `Game Over! The word was ${chosenWord}.`
    }
    document.removeEventListener("keydown", keyDownEventListener)
    const keyboardButtons = document.querySelectorAll('.keyboard-button');
    keyboardButtons.forEach(button => {
        button.disabled = true;
        button.removeEventListener("click", clickEventListener);
    })
}
document.addEventListener('DOMContentLoaded', () => {
    initializeGame();
    const resetButton = document.getElementById('reset')
    resetButton.addEventListener('click', () => {
        initializeGame();
        playGame();
    })
});
