let x, y;
const tokens = ["x", "o"];
let userToken = ""
let computerToken = ""
let result = ""
function tokenPicker() {
    userToken = tokens[Math.floor(Math.random() * tokens.length)]
    if (userToken === "x") {
        computerToken = "o"
    }
    else {
        computerToken = "x"
    }
}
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
function getCell(x, y) {
    const cell = gameTable.filter(row => {
        return row.x === x && row.y === y;
    })
    return cell;
}
let getEmptyCells = gameTable.filter(row => {
    return row.state == "unused";
})
function getUsedCells() {
    const x = gameTable.filter(row => {
        return row.state == "used";
    })
    return x;
}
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
}
function computerMove() {
    //get empty cells
    //if no empty cells, console.log("song about empty/full") -> return
    //pick random empty cell
    //call clickcell(random cell id,"o"/computertoken)
    let emptyCells = gameTable.filter(row => row.state == "unused");
    let randomCell = getEmptyCells[Math.floor(Math.random() * getEmptyCells.length)].id;
    clickCell(randomCell, computerToken);
    console.log("computer clicked: ", randomCell);
    getEmptyCells = emptyCells
}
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
}
function getColumn(column) {
    //takes in the column: 0, 1, or 2
    //return values of said column
    const result = gameTable.filter(cell => {
        return cell.x == column;
    })
    return result;
}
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
}
function getRow(row) {
    //takes in row: 0, 1, or 2
    //returns values of said row
    const result = gameTable.filter(cell => {
        return cell.y === row;
    })
    return result;
}
function getAllPaths() {
    let arr = []
    for (let i = 0; i <= 2; i++) {
        arr.push(getRow(i));
        arr.push(getColumn(i))
    }
    arr.push(getDiaDown());
    arr.push(getDiaUp());
    return arr
}
function getDiaDown() {
    //takes in downward diagonal. no need for a parameter to be passed.
    //returns values of the diagonal
    const result = gameTable.filter(cell => {
        return cell.x == cell.y;
    })
    return result;
}
function getDiaUp() {
    //takes in upward diagonal. no need for a parameter to be passed.
    //returns values of the diagonal
    const result = gameTable.filter(cell => {
        return cell.y === -cell.x + 2
    })
    return result;
}
function ticTacToe() {
    let cellId
    tokenPicker()
    console.log(`the user has received: ${userToken}, and the computer has received: ${computerToken}`)
    while (result !== "win" && result !== "loss" && result !== "draw") {
        console.log("outer loop!")
        cellId = parseInt(prompt("enter a cell number: "))
        if (clickCell(cellId, userToken) == false) {
            continue;
        }
        clickCell(cellId, userToken)
        console.log(gameTable)
        result = checkCondition()
        if (result == false) {
            console.log("going into if statement")
            if (getEmptyCells.length === 0) {
                gameOver("draw")
            }
            else {
                //computer clicks
                computerMove()
                result = checkCondition()

                if (getEmptyCells.length === 0) {
                    gameOver("draw")
                }
                else {
                    //find winner
                    //e.g: gameOver(result)
                    result = checkCondition()
                    if (Array.isArray(result) && result[0].value === computerToken) {
                        gameOver("loss");
                    }
                    if (Array.isArray(result) && result[0].value === userToken) {
                        gameOver("win");
                    }
                    else {
                        continue;
                    }
                }
            }
        }
        else {
            if (result[0].value === userToken) {
                gameOver("win")
            }
            else {
                gameOver("loss")
            }

        }

    }
}
function gameOver(decision) {
    if (decision === "win") {
        console.log("Congratulations! You Won!")
        result = decision
        return;
    }
    if (decision === "loss") {
        console.log("Better Luck Next Time!")
        result = decision
        return;
    }
    if (decision === "draw") {
        console.log("What a Fierce Battle!")
        result = decision
        return;
    }
    else {
        throw console.error("Invalid Result!")
    }
}