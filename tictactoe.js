const board = document.getElementById("board");
const gameStatus = document.getElementById("status")
const gameStatusText = document.querySelector('[data-status-text]');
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
let getEmptyCells = gameTable.filter(row => row.state == "unused");
initializeGame();
function cellCreator() {
    for (let i = 0; i < gameTable.length; i++) {
        const cellDiv = document.createElement("div");
        cellDiv.id = i.toString();
        cellDiv.className = "cell";
        board.appendChild(cellDiv);
    }
}
function tokenPicker() {
    userToken = tokens[Math.floor(Math.random() * tokens.length)]
    computerToken = userToken === "x" ? "o" : "x"
    // console.log(userToken)
    // console.log(gameTable)
};
//handles the user's turn
function handleUserClick(e) {
    //removeCellClicker();
    const cell = e.target;
    e.preventDefault();
    if (clickCell(cell.id, userToken)) {
        cell.classList.add(userToken);
        cell.innerHTML = userToken;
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
    cellCreator();
    cellEventAdder();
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
    const selectedCell = gameTable.find(cell => cell.id == cellId);
    switch (true) {
        case !selectedCell:
            console.log("i couldn't find one ;(");
            return false;
        case selectedCell.state === "unused":
            selectedCell.value = token;
            selectedCell.state = "used";
            getEmptyCells = gameTable.filter(row => row.state === "unused");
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
            const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)].id;
            clickCell(randomCell, computerToken);
            getEmptyCells = emptyCells;
            const selectedCellElement = document.getElementById(randomCell);
            selectedCellElement.classList.add(computerToken);
            selectedCellElement.innerHTML = computerToken;
            conditionArr = checkCondition();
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
                                gameOver("win");
                                break;
                            case computerToken:
                                gameOver("loss");
                                break;
                            default:
                                //addCellClicker();
                                break;
                        }
                    }
            }
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
}
function checkSame(arr) {
    //takes in input of row
    //checks if all elements have the value of used
    //all tokens are the same
    if (arr.length !== 3) {
        //console.log("Something is wrong")
        throw console.error("Must have 3 elements!");
    }
    else {
        //if ((arr[0].state == "used") && (arr[0].value !== null) && (arr[0].value == arr[1].value) && (arr[1].value == arr[2].value)) {
        if ((arr[0].value == arr[1].value && arr[1].value == arr[2].value) && (arr[0].state == "used" && arr[1].state == "used" && arr[2].state == "used")) {
            //console.log("inside CheckSame If")
            if (arr[0].value === userToken) {
                gameOver("win");
                // console.log("Win inside CheckSame")
                return true
            }
            else {
                // console.log("Lose inside CheckSame")
                gameOver("loss");
            }
            return;
        }
        else {
            //console.log("in Else of main condition")
            //console.log(`${arr[0].state} ${arr[1].state} ${arr[2].state}  && ${arr[0].value} ${arr[1].value} ${arr[2].value})`)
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
    return arr;
};
function checkCondition() {
    //will return if the game is finished
    //return false no win
    //else: return winning array element
    //win condition: 3 tokens in a row, column, or diagonal.
    //check all same
    //if true: return winning array element
    const paths = getAllPaths();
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
            gameStatus.classList.add("show");
            break;
        case "loss":
            gameStatusText.innerText = "Aw, Better Luck Next Time!";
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
    gameStatus.classList.remove("show");
}
function removeCellClicker() {
    const gridItems = document.querySelector(".cell");
    for (let i = 0; i < gridItems.length; i++) {
        if (parseInt(gridItems[i].id) === getEmptyCells[i].id) {
            gridItems[i].removeEventListener("click", handleUserClick);
            console.log("HI")
        }
        else {
            console.log("they're not equal. (removeCellClicker)");
        }
    }
};
function addCellClicker() {
    const gridItems = document.querySelector(".cell");
    for (let i = 0; i < gridItems.length; i++) {
        if (parseInt(gridItems[i].id) === getEmptyCells[i].id) {
            gridItems[i].addEventListener("click", handleUserClick, { once: true });
        }
        else {
            console.log("they're not equal. (addCellClicker)");
        }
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