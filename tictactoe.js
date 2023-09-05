const board = document.getElementById("board")
let gameCells = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
const classX = "x"
const classO = "o"
const cellChosen = gameCells[Math.floor(Math.random() * gameCells.length)];
const computerCell = document.getElementById(cellChosen);
let userToken = "";
let computerToken = "";
const tokens = ["x", "o"];
const gridItems = document.querySelectorAll(".cell");
let result = "";
let conditionArr
let gameTable = [
    { x: 0, y: 0, state: "unused", value: null, id: 1 },
    { x: 0, y: 1, state: "unused", value: null, id: 2 },
    { x: 0, y: 2, state: "unused", value: null, id: 3 },
    { x: 1, y: 0, state: "unused", value: null, id: 4 },
    { x: 1, y: 1, state: "unused", value: null, id: 5 },
    { x: 1, y: 2, state: "unused", value: null, id: 6 },
    { x: 2, y: 0, state: "unused", value: null, id: 7 },
    { x: 2, y: 1, state: "unused", value: null, id: 8 },
    { x: 2, y: 2, state: "unused", value: null, id: 9 }
]
const output = document.getElementById("output")
let getEmptyCells = gameTable.filter(row => row.state == "unused")
initializeGame();
function cellCreator() {
    for (let i = 0; i < gameTable.length; i++) {
        const cellDiv = document.createElement("div");
        cellDiv.className = "cell"
        board.appendChild(cellDiv)
    }
}
function tokenPicker() {
    userToken = tokens[Math.floor(Math.random() * tokens.length)]
    computerToken = userToken === "x" ? "o" : "x"
    console.log(userToken)
    console.log(gameTable)
};
function handleUserClick(e) {
    // console.log(this.id);
    //const cell = document.getElementById(String(this.id))
    const cell = e.tTarget;
    const cellId = cell.id
    if (clickCell(cellId, userToken)) {
        cell.classList.add(`token${userToken.toUpperCase()}`)
        cell.innerHTML = userToken;
        console.log(gameTable)
    }
    else {
        return;
    }
    conditionArr = checkCondition();
    if (conditionArr == false) {
        if (getEmptyCells.length === 0) {
            gameOver("draw");
        }
        else {
            setTimeout(computerMove, 1000);
        }
    }
    else {
        if (Array.isArray(conditionArr)) {
            if (conditionArr[0].value === userToken) {
                gameOver("win")
            }
            if (conditionArr[0].value === computerToken) {
                gameOver("loss")
            }
        }
        else {
            return;
        }
    }
};

function initializeGame() {
    tokenPicker();
    cellCreator();
    for (let i = 0; i < gridItems.length; i++) {
        gridItems[i].addEventListener("click", handleUserClick, { once: true });
        console.log(`adding E.L to item ${i}`)
    }
};
function getCell(x, y) {
    const cell = gameTable.filter(row => {
        return row.x === x && row.y === y;
    })
    return cell;
};
function getUsedCells() {
    const x = gameTable.filter(row => {
        return row.state == "used";
    })
    return x;
};
//returns true when the selected cell is unused
//returns false if the selected cell is used or doesn't exist
function clickCell(cellId, token) {
    const selectedCell = gameTable.find(cell => cell.id === cellId);
    if (!selectedCell) {
        return false;
    }
    if (selectedCell.state === "unused") {
        selectedCell.value = token;
        selectedCell.state = "used";
        getEmptyCells = gameTable.filter(row => row.state === "unused")
        return true;
    }
    else {
        return false;
    }
};
async function computerMove() {
    //get empty cells
    //if no empty cells, console.log("song about empty/full") -> return
    //pick random empty cell
    //call clickcell(random cell id,"o"/computertoken)
    let emptyCells = gameTable.filter(row => row.state === "unused");
    if (emptyCells.length === 0) {
        gameOver("draw")
        return;
    }
    let randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)].id;
    clickCell(randomCell.id, computerToken);
    console.log("computer clicked: ", randomCell);
    getEmptyCells = emptyCells;
    const selectedCellElement = document.getElementById(randomCell.id)
    selectedCellElement.classList.add(`token${computerToken.toUpperCase()}`);
    selectedCellElement.innerHTML = computerToken;
    conditionArr = checkCondition();
    if (conditionArr == false) {
        //find winner
        //e.g: gameOver(result)
        if (emptyCells.length === 0) {
            gameOver("draw")
            return;
        }
        result = checkCondition()
        if (Array.isArray(conditionArr)) {
            if (conditionArr[0].value === userToken) {
                result = "win"
            }
            if (conditionArr[0].value === computerToken) {
                result = "loss"
            }
            else {
                return;
            }
        }
    }
    await new Promise(resolve => setTimeout(resolve, 1000))
};
function checkSame(arr) {
    //takes in input of row
    //checks if all elements have the value of used
    //all tokens are the same
    if (arr.length !== 3) {
        throw console.error("Must have 3 elements!");
    }
    else {
        if ((arr[0].state == "used") && (arr[0].value !== null) && (arr[0].value == arr[1].value) && (arr[1].value == arr[2].value)) {
            if (arr[0].value === userToken) {
                result = "win";
            }
            else {
                result = "loss";
            }
            return;
        }
        else {
            return false
        }
    }
};
function getColumn(column) {
    //takes in the column: 0, 1, or 2
    //return values of said column
    const result = gameTable.filter(cell => {
        return cell.x == column;
    })
    return result;
};
function getRow(row) {
    //takes in row: 0, 1, or 2
    //returns values of said row
    const result = gameTable.filter(cell => {
        return cell.y === row;
    })
    return result;
};
function getDiaDown() {
    //takes in downward diagonal. no need for a parameter to be passed.
    //returns values of the diagonal
    const result = gameTable.filter(cell => {
        return cell.x == cell.y;
    })
    return result;
};
function getDiaUp() {
    //takes in upward diagonal. no need for a parameter to be passed.
    //returns values of the diagonal
    const result = gameTable.filter(cell => {
        return cell.y === -cell.x + 2
    })
    return result;
};
function getAllPaths() {
    let arr = []
    for (let i = 0; i <= 2; i++) {
        arr.push(getRow(i));
        arr.push(getColumn(i))
    }
    arr.push(getDiaDown());
    arr.push(getDiaUp());
    return arr
};
function checkCondition() {
    //will return if the game is finished
    //return false no win
    //else: return winning array element
    //win condition: 3 tokens in a row, column, or diagonal.
    //check all same
    //if true: return winning array element
    let paths = getAllPaths()
    for (let i = 0; i < paths.length; i++) {
        if (checkSame(paths[i])) {
            return paths[i];
        }
    }
    return false
};
function gameOver(result) {
    if (result === "win") {
        output.innerHTML = "Congratulations! You Won!";
    }
    if (result === "loss") {
        output.innerHTML = "Aw, Better Luck Next Time!";
    }
    if (result === "draw") {
        output.innerHTML = "What a Fierce Battle!"
    }
    else {
        throw console.error("Invalid Result!")
    }
};