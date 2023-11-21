const board = document.getElementById("board");
const gameStatus = document.getElementById("status")
const gameStatusText = document.querySelector('[data-status-text]');
let userWins = 0;
let cpuWins = 0;
let wlr = 0;
//this reset button is temporary
const restartButton = document.getElementById("restartButton");
restartButton.addEventListener("click", resetGame);
let gameCells = ["0", "1", "2", "3", "4", "5", "6", "7", "8"];
const classX = "x";
const classO = "o";
const cellChosen = gameCells[Math.floor(Math.random() * gameCells.length)];
const computerCell = document.getElementById(cellChosen);
let userToken = "";
let computerToken = "";
const tokens = ["x", "o"];
let result = "";
let conditionArr;
let gameTable = [
    { x: 0, y: 0, state: "unused", value: null, id: 0 },
    { x: 0, y: 1, state: "unused", value: null, id: 1 },
    { x: 0, y: 2, state: "unused", value: null, id: 2 },
    { x: 1, y: 0, state: "unused", value: null, id: 3 },
    { x: 1, y: 1, state: "unused", value: null, id: 4 },
    { x: 1, y: 2, state: "unused", value: null, id: 5 },
    { x: 2, y: 0, state: "unused", value: null, id: 6 },
    { x: 2, y: 1, state: "unused", value: null, id: 7 },
    { x: 2, y: 2, state: "unused", value: null, id: 8 }
];
initializeGame();
function cellCreator(table) {
    for (let i = 0; i < table.length; i++) {
        const cellDiv = document.createElement("div");
        cellDiv.id = i.toString();
        cellDiv.className = "cell";
        board.appendChild(cellDiv);
    }
}
function tokenPicker() {
    userToken = tokens[Math.floor(Math.random() * tokens.length)]
    computerToken = userToken === "x" ? "o" : "x"
};
//handles the user's turn
function handleUserClick(e) {
    //removeCellClicker();
    const cell = e.target;
    e.preventDefault();
    if (!clickCell(gameTable, cell.id, userToken)) {
        return;
    }
    cell.classList.add(userToken);
    cell.innerHTML = userToken;
    //checking if the game is over
    // if the game is over call function value for win loss or draw
    conditionArr = checkCondition(gameTable);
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
                gameOver("win");
            }
            if (conditionArr[0].value === computerToken) {
                gameOver("loss");
            }
        }
        else {
            return;
        }
    }
};

function initializeGame() {
    tokenPicker();
    cellCreator(gameTable);
    cellEventAdder();
    const savedUserWins = getCookie("userWins");
    const savedCpuWins = getCookie("cpuWins");
    const savedWlr = getCookie("wlr")
    if (savedUserWins !== null) {
        userWins = savedUserWins;
        document.getElementById("userWins").innerHTML = userWins;
    }
    if (savedCpuWins !== null) {
        cpuWins = savedCpuWins;
        document.getElementById("cpuWins").innerHTML = cpuWins;
    }
    if (savedWlr !== null) {
        wlr = savedWlr;
        document.getElementById("wlr").innerHTML = wlr;
    }
};
// function getCell(x, y) {
//     const cell = gameTable.filter(row => {
//         return row.x === x && row.y === y;
//     })
//     return cell;
// };
// function getUsedCells() {
//     const x = gameTable.filter(row => {
//         return row.state == "used";
//     })
//     return x;
// };
//returns true when the selected cell is unused
//returns false if the selected cell is used or doesn't exist
function clickCell(state, cellId, token) {
    const selectedCell = state.find(cell => cell.id == cellId);
    switch (true) {
        case !selectedCell:
            console.error("no cell exists!");
            return false;
        case selectedCell.state === "unused":
            selectedCell.value = token;
            selectedCell.state = "used";
            getEmptyCells = state.filter(row => row.state === "unused");
            return true;
        default:
            return false;
    }
};
async function computerMove() {
    //get empty cells
    //if no empty cells, console.log("song about empty/full") -> return
    //pick random empty cell
    //call clickcell(random cell id,"o"/computertoken)
    const emptyCells = gameTable.filter(row => row.state === "unused");
    switch (true) {
        //no cells left to play, so the game must end
        case emptyCells.length === 0:
            gameOver("draw");
            return;
        //there are cells left
        default:
            // const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)].id;
            // clickCell(gameTable, randomCell, computerToken);
            // getEmptyCells = emptyCells;
            // const selectedCellElement = document.getElementById(randomCell);
            // selectedCellElement.classList.add(computerToken);
            // selectedCellElement.innerHTML = computerToken;
            //randomized computer moves! ^


            //best computer moves possible
            let cMode = (computerToken === "x") ? "max" : "min";
            let cMove = miniMax(gameTable, computerToken, cMode, 0)
            clickCell(gameTable, cMove.BestMove, computerToken);
            const selectedCellElement = document.getElementById(cMove.BestMove);
            selectedCellElement.classList.add(computerToken);
            selectedCellElement.innerHTML = computerToken;
            conditionArr = checkCondition(gameTable);
            switch (conditionArr) {
                case false:
                    if (emptyCells.length === 0) {
                        gameOver("draw")
                        break;
                    }
                default:
                    if (Array.isArray(conditionArr)) {
                        switch (conditionArr[0].value) {
                            case userToken:
                                console.log("calling gameOver line 157");
                                gameOver("win");
                                break;
                            case computerToken:
                                gameOver("loss");
                                break;
                            default:
                                break;
                        }
                    }
            }
    }
}
function checkSame(arr) {
    //takes in input of row
    //checks if all elements have the value of used
    //if all tokens are the same: return true
    //else: return false
    if (arr.length !== 3) {
        throw console.error("Must have 3 elements!");
    }
    else {
        if ((arr[0].value == arr[1].value && arr[1].value == arr[2].value) && (arr[0].state == "used" && arr[1].state == "used" && arr[2].state == "used")) {
            return true;
        }
        else {
            return false
        }
    }
};
function getColumn(column, state) {
    //takes in the column: 0, 1, or 2
    //return values of said column
    const result = state.filter(cell => {
        return cell.x == column;
    })
    return result;
};
function getRow(row, state) {
    //takes in row: 0, 1, or 2
    //returns values of said row
    const result = state.filter(cell => {
        return cell.y === row;
    })
    return result;
};
function getDiaDown(state) {
    //takes in downward diagonal. no need for a parameter to be passed.
    //returns values of the diagonal
    const result = state.filter(cell => {
        return cell.x == cell.y;
    })
    return result;
};
function getDiaUp(state) {
    //takes in upward diagonal. no need for a parameter to be passed.
    //returns values of the diagonal
    const result = state.filter(cell => {
        return cell.y === -cell.x + 2
    })
    return result;
};
function getAllPaths(state) {
    let arr = [];
    for (let i = 0; i <= 2; i++) {
        arr.push(getRow(i, state));
        arr.push(getColumn(i, state));
    }
    arr.push(getDiaDown(state));
    arr.push(getDiaUp(state));
    return arr;
};
function checkCondition(state) {
    //will return if the game is finished
    //return false no win
    //else: return winning array element
    //win condition: 3 tokens in a row, column, or diagonal.
    //check all same
    //if true: return winning array element
    const paths = getAllPaths(state);
    for (let i = 0; i < paths.length; i++) {
        if (checkSame(paths[i])) {
            return paths[i];
        }
    }
    return false;
};
function gameOver(gameResult) {
    switch (gameResult.trim()) {
        case "win":
            gameStatusText.innerText = "Congratulations! You Won!";
            userWins++;
            wlr = Math.round(((userWins / cpuWins) + Number.EPSILON) * 100) / 100;
            setCookie("wlr", wlr, 1);
            setCookie("userWins", userWins, 1);
            document.getElementById("userWins").innerHTML = userWins;
            document.getElementById("wlr").innerHTML = wlr;
            gameStatus.classList.add("show");
            break;
        case "loss":
            gameStatusText.innerText = "Aw, Better Luck Next Time!";
            cpuWins++;
            wlr = Math.round(((userWins / cpuWins) + Number.EPSILON) * 100) / 100;
            setCookie("wlr", wlr, 1);
            setCookie("cpuWins", cpuWins, 1);
            document.getElementById("cpuWins").innerHTML = cpuWins;
            document.getElementById("wlr").innerHTML = wlr;
            gameStatus.classList.add("show");
            break;
        case "draw":
            gameStatusText.innerText = "What A Fierce Battle!";
            gameStatus.classList.add("show");
            break;
        default:
            throw console.error("Invalid Result!");
    }
};
function cellEventAdder() {
    const gridItems = document.querySelectorAll(".cell");
    for (let i = 0; i < gridItems.length; i++) {
        gridItems[i].addEventListener("click", handleUserClick, { once: true });
    }
};
function resetGame() {
    gameTable = [
        { x: 0, y: 0, state: "unused", value: null, id: 0 },
        { x: 0, y: 1, state: "unused", value: null, id: 1 },
        { x: 0, y: 2, state: "unused", value: null, id: 2 },
        { x: 1, y: 0, state: "unused", value: null, id: 3 },
        { x: 1, y: 1, state: "unused", value: null, id: 4 },
        { x: 1, y: 2, state: "unused", value: null, id: 5 },
        { x: 2, y: 0, state: "unused", value: null, id: 6 },
        { x: 2, y: 1, state: "unused", value: null, id: 7 },
        { x: 2, y: 2, state: "unused", value: null, id: 8 }
    ];
    const gridItems = document.querySelectorAll(".cell");
    for (let i = 0; i < gridItems.length; i++) {
        if (gridItems[i].classList.contains(userToken) || gridItems[i].classList.contains(computerToken)) {
            gridItems[i].classList.remove(userToken, computerToken);
        }
        gridItems[i].innerHTML = "";

    }
    addCellClicker();
    gameStatus.classList.remove("show");
}
function removeCellClicker() {
    const gridItems = document.querySelectorAll(".cell");
    for (let i = 0; i < gridItems.length; i++) {
        gridItems[i].removeEventListener("click", handleUserClick);
    }
};
function addCellClicker() {
    const gridItems = document.querySelectorAll(".cell");
    for (let i = 0; i < gridItems.length; i++) {
        gridItems[i].addEventListener("click", handleUserClick, { once: true });
    }
};
function setCookie(name, value, daysToLive) {
    const date = new Date();
    date.setTime(date.getTime() + (daysToLive * 24 * 60 * 1000))
    let expires = "expires=" + date.toUTCString();
    document.cookie = `${name}=${value}; ${expires}`
    //console.log(`Setting cookie ${name} to ${value}`)
};
function deleteCookie(name) {
    setCookie(name, null, null);
};
function getCookie(name) {
    const cDecoded = decodeURIComponent(document.cookie)
    const cArray = cDecoded.split("; ");
    for (let i = 0; i < cArray.length; i++) {
        const cookie = cArray[i]
        const [cookieName, cookieValue] = cookie.split("=")
        if (cookieName == name) {
            //console.log(cookieValue)
            return Number(cookieValue)
        }
    };
    return null;
};
function miniMax(state, turn, mode, level) {
    //state is the current state of the board
    //state will be like gameTable
    //turn is the current turn on the board
    //mode is minimizing or maximizing
    //x: maximizing -> 1
    //o: minimizing -> -1
    //check if game = over if true: return -1, 0, or 1 depending on result
    //else: find all possible states for next move and call miniMax with those states
    //      look at the return values from each instance and see the best move depending on max/min mode
    //get all possible moves
    //
    let ret = { BestMove: "", eval: 0, Turn: turn };
    let result = checkCondition(state);
    //checks hypothetical winner
    if (result) {
        if (result[0].value == "x") {
            console.log(`x won`)
            ret.eval = 1;
        }
        else {
            //not checking condition cuz checkCondition doesn't deal with draws must be win/loss
            console.log(`o won`);
            ret.eval = -1;
        }
        return ret;
    }
    //array of unused cells
    let possibleMoves = state.filter(row => row.state === "unused");
    if (possibleMoves.length < 1 || level > 10) {
        console.log("fin.");
        return ret;
    }
    else {
        let bestMove = "";
        let bestMoveEval;
        if (turn === "x") {
            bestMoveEval = -2;
        }
        else {
            bestMoveEval = 2;
        }
        let newLevel = level + 1;
        //move will be each unused cell
        //checks the possible moves for each possible move
        possibleMoves.forEach(move => {
            let currentMove = move.id;
            let newState = copyArray(state);
            newState[currentMove].state = "used";
            newState[currentMove].value = turn;
            // // console.log(newState);
            console.log(`going to put ${turn} in cell ${currentMove}. we're at level ${level}.`);
            if (turn === "x") {
                //minimizing
                //moveEval = ret, properties: BestMove, eval, & Turn.
                //moveEval's properties must be accessed when attempting to use moveEval
                let moveEval = miniMax(newState, "o", "min", newLevel);
                console.log(`Move Eval: ${moveEval.eval}`);
                if (moveEval.eval > bestMoveEval) {
                    bestMoveEval = moveEval.eval;
                    bestMove = currentMove;
                    console.log(newState);
                    // return ret
                }
                // console.log(`changing turn to ${turn}...`);
            }
            else {
                //maximizing
                let moveEval = miniMax(newState, "x", "max", newLevel);
                if (moveEval.eval < bestMoveEval) {
                    bestMoveEval = moveEval.eval;
                    bestMove = currentMove;
                    console.log(newState);
                }
            }

        })
        ret.BestMove = bestMove;
        ret.eval = bestMoveEval;
        console.log(`Best Move for ${turn} is ${ret.BestMove}.`)
        return ret;
    }
};
function copyArray(arr) {
    let arrCopy = [];
    arrCopy = JSON.parse(JSON.stringify(arr));
    return arrCopy;
}