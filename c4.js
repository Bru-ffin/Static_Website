/*2 player Version:
win condition calculator (in server not browser; the browser will receive commands from the server through AJAX)
Server that knows the state
session information
ensure fair play
link generator to allow the invitation of user to another user's session
P1 joins the game(Game page is loaded)->Check if the user has c4 Cookie. If not, tell server they don't. server to generate a new GUID and set cookie for user.
P1->Starts new C4 Game-> Generate new GameID
*/
const board = document.getElementById("board");
const gameStatus = document.getElementById("status")
const gameStatusText = document.querySelector('[data-status-text]');
const restartButton = document.getElementById("restartButton");
const okayButton = document.getElementById("okayButton");
restartButton.addEventListener("click", initializeGame);
okayButton.addEventListener("click", softResetGame);
const beep = new Audio("beep2.mp3");
const tokens = ["red", "yellow"];
const TTL = { red: "A", yellow: "B" };
let fen = "";
let gameTable = [];
let redWins = 0;
let yellowWins = 0;
let draws = 0;
let currentToken = tokens[0];
let twoDARR = [[35, 36, 37, 38, 39, 40, 41], [28, 29, 30, 31, 32, 33, 34]
    , [21, 22, 23, 24, 25, 26, 27], [14, 15, 16, 17, 18, 19, 20]
    , [7, 8, 9, 10, 11, 12, 13, 13], [0, 1, 2, 3, 4, 5, 6]]
//cellCreator(gameTable);
//cellEventAdder();
function updateScoreboard() {
    document.getElementById("redWins").innerHTML = redWins;
    document.getElementById("yellowWins").innerHTML = yellowWins;
    document.getElementById("draws").innerHTML = draws;

}
//if no stats
function updateStats(gameCon) {
    if (gameCon == "red") {
        redWins++;
        setCookie("redWins", redWins, 1);
    }
    else if (gameCon == "yellow") {
        yellowWins++;
        setCookie("yellowWins", yellowWins, 1);
    }
    else if (gameCon == "draw") {
        draws++;
        setCookie("draws", draws, 1);
    }
    else {
        throw console.error("Invalid Result!")
    }
    updateScoreboard();
}
function initializeGame() {
    const savedRedWins = getCookie("redWins");
    const savedYellowWins = getCookie("yellowWins");
    const savedDraws = getCookie("draws");
    if (savedRedWins !== null || savedYellowWins !== null || savedDraws !== null) {
        redWins = savedRedWins;
        yellowWins = savedYellowWins;
        draws = savedDraws;
    }
    updateScoreboard();
    cellClear("board");
    gameTable = tableMaker(6, 7);
    cellCreator(gameTable);
    cellEventAdder();
    currentToken === tokens[0];
    gameStatus.classList.remove("show");
}
initializeGame();
//gameTable[6] has id: 0 and gameTable[0] has id: 6.
//We want the opposite result for both of these instances => gameTable[0] has id: 0 and gameTable[6] has id: 6.
function tableMaker(rows, columns,) {
    let arr = [];
    let value;
    for (let i = rows - 1; i >= 0; i--) {
        for (let j = 0; j < columns; j++) {
            value = { x: j, y: i, state: "unused", value: null, id: i * columns + j };
            arr.push(value);
        }
    }
    return arr;
};

function cellCreator(table) {
    table.forEach((cell) => {
        const cellDiv = document.createElement("div");
        cellDiv.id = cell.id.toString();
        cellDiv.className = "cell";
        //cellDiv.innerHTML = `${cell.x} ${cell.y} ${cell.id} `
        // let idex = cell.id;
        //console.log(table[idex].value)
        board.appendChild(cellDiv);
    })
};
function cellClear(elementId) {
    document.getElementById(elementId).innerHTML = "";
}
// function cellCreatorOld(table) {
//     for (let i = table.length; i > 0; i--) {
//         const cellDiv = document.createElement("div");
//         cellDiv.id = table[i - 1].id.toString();
//         cellDiv.className = "cell";
// cellDiv.innerHTML = `${table[i - 1].x}, ${table[i - 1].y} `
//         cellDiv.innerHTML = `${table[i - 1].id} `
//         let idex = table[i - 1].id;
//         console.log(table[idex].value)
//         board.appendChild(cellDiv);
//     }
// };
//takes in a cell and finds the other cells in its column
function columnFinder(cell, table) {
    let element = table.find(cellElement => {
        return cellElement.id === cell
    })
    let column = table.filter(tableElement => {
        return tableElement.x === element.x
    });
    return column.sort((a, b) => b.id - a.id);
};
function cellFinder(column) {
    let result = "";
    if (column[0].state == "used") {
        result = null;
        return result;
    }
    else {
        column.forEach(cell => {
            if (!result) {
                result = cell;
            }
            else {
                if (result.y > cell.y && cell.state == "unused") {
                    result = cell;
                }
            }
        })
        return result;
    }
};
function columnStyler(arr) {
    arr.forEach(cell => {
        if (currentToken == tokens[0]) {
            document.getElementById(cell.id).classList.add("highlighted1");
        }
        else {
            document.getElementById(cell.id).classList.add("highlighted2");
        }

    })
};
function columnDeStyler(arr) {
    arr.forEach(cell => {
        document.getElementById(cell.id).classList.remove("highlighted1");
        document.getElementById(cell.id).classList.remove("highlighted2");
    })
};
// function clickCell(state, cellId, token) {
//     const selectedCell = state.find(cell => cell.id == cellId);
//     switch (true) {
//         case !selectedCell:
//             console.error("no cell exists!");
//             return false;
//         case selectedCell.state === "unused":
//             selectedCell.value = token;
//             selectedCell.state = "used";
//             getEmptyCells = state.filter(row => row.state === "unused");
//             return true;
//         default:
//             return false;
//     }
// };
function mouseHover(e) {
    let column = columnFinder(parseInt(e.target.id), gameTable);
    columnStyler(column);
    //beep.play()
};
function mouseLeaver(e) {
    let column = columnFinder(parseInt(e.target.id), gameTable);
    columnDeStyler(column);
};
function cellClick(e) {
    let column = columnFinder(parseInt(e.target.id), gameTable);
    insertToken(column, currentToken, gameTable)
    if (currentToken == tokens[0]) {
        currentToken = tokens[1];
    }
    else {
        currentToken = tokens[0];
    }
};
function insertToken(column, token, table) {
    let cell = cellFinder(column)
    if (cell != null) {
        document.getElementById(cell.id).classList.add(token);
        // console.log(cell.id);
        table.find(cellElement => { return cellElement.id === cell.id }).state = "used"
        table.find(cellElement => { return cellElement.id === cell.id }).value = token
        fen = updateFEN(gameTable);
        console.log(updateFEN(gameTable));
        checkWin(gameTable);
    }
};
function cellEventAdder() {
    const gridItems = document.querySelectorAll(".cell");
    for (let i = 0; i < gridItems.length; i++) {
        gridItems[i].addEventListener("mouseover", mouseHover);
        gridItems[i].addEventListener("mouseout", mouseLeaver);
        gridItems[i].addEventListener("click", cellClick);
    }
};
function cellEventRemover() {
    const gridItems = document.querySelectorAll(".cell");
    for (let i = 0; i < gridItems.length; i++) {
        gridItems[i].removeEventListener("mouseover", mouseHover);
        gridItems[i].removeEventListener("mouseout", mouseLeaver);
        gridItems[i].removeEventListener("click", cellClick);
    }
}
function updateFEN(game) {
    let fen = [];
    for (let x = 0; x < 6; x++) {
        let blanks = 0;
        for (let y = 0; y < 7; y++) {
            const index = x * 7 + y;
            //case of an empty cell
            if (game[index].value === null) {
                blanks++;
            }
            //case of a full cell
            else {
                if (blanks > 0) {
                    fen.push(blanks);
                    blanks = 0;
                }
                fen.push(TTL[game[index].value]);
            }
        }
        //measures distance between full cells
        if (blanks > 0) {
            fen.push(blanks);
        }
        //indicates the next row
        if (x < 5) {
            fen.push("/");
        }
    }
    //shows the current turn
    fen.push(currentToken === "red" ? "A" : "B");
    return fen;
};
//pass an FEN that updates the gameTable
//if a row is blank with just 7, then skip to the next row. otherwise, skip when the slash is reached
function useFEN(fen, game) {
    for (let i = 0; i < 2; i++) {
        if (i == 0) {
            for (let x = 0; x < 6; x++) {
                for (let y = 0; y < 7; y++) {
                    const index = x * 7 + y;
                    if (typeof item === "number") {
                        y += item
                    }
                    else {
                        switch (item) {
                            case "A":
                                console.log("red")
                                game[index].value = "red";
                                game[index].stated = "used";
                            case "B":
                                console.log("yellow")
                                game[index].value = "yellow";
                                game[index].stated = "used";
                            case "/":
                                break;
                            default:
                                throw console.error("Invalid FEN!");
                        }
                    }
                }
            }
        }
    }
}
//gets rows within the c4 board
function getRows(row, state) {
    const result = state.filter((cell) => cell.y == row)
    return result;
};
//gets columns within the c4 board
function getCols(column, state) {
    const result = state.filter((cell) => cell.x === column)
    return result;
};
function stalemate(state) {
    const result = state.filter((cell) => cell.state == "unused")
    if (result.length === 0) {
        return true;
    }
    else {
        return false;
    }
}
//gets diagonals within the c4 board
// function getDias(state) {
//     const result = state.filter((cell) => {
//         return cell.x === cell.y ||
//             -cell.x + 2 === cell.y ||
//             -cell.x + 3 === cell.y ||
//             -cell.x + 4 === cell.y ||
//             -cell.x + 5 === cell.y ||
//             - cell.x + 6 === cell.y ||
//             -cell.x + 7 === cell.y ||
//             -cell.x + 8 === cell.y ||
//             cell.x === cell.y + 1 ||
//             cell.x === cell.y + 2 ||
//             cell.x === cell.y + 3
//     })
//     return result;
// };
//check for win condition of the board (diagonal functionality yet to be implemented)
//win condition: return winning arr
//r corresponds to the number of consecutive red tokens found within a row, column, or diagonal
//y is the same but with yellow tokens
function checkWin(state) {
    //for loop checking for winning rows
    for (let row = 0; row < 6; row++) {
        let subject = getRows(row, state);
        if (checkFour(currentToken, subject)) {
            gameOver(currentToken)
            return subject;
        }
    }
    //for loop checking for winning columns
    for (let column = 0; column < 7; column++) {
        let subject = getCols(column, state);
        if (checkFour(currentToken, subject)) {
            gameOver(currentToken)
            return subject;
        }
    }

    //checking for winning diagonals(DIRTY)
    let subject = getDias(gameTable);
    for (let i = 0; i < subject.length; i++) {
        if (checkFour(currentToken, subject[i])) {
            gameOver(currentToken);
            return subject;
        }
    }
    //case of no winning row, column, or diagonal
    if (stalemate(gameTable)) {
        console.log("stalemate in checkwin")
        gameOver("draw");
    }
}
//takes current token and says who won
function gameOver(gameCon) {
    if (gameCon == "red") {
        gameStatusText.innerText = "Red Won!";

    }
    else if (gameCon == "yellow") {
        gameStatusText.innerText = "Yellow Won!";
    }
    else if (gameCon == "draw") {
        gameStatusText.innerText = "Draw!";
    }
    else {
        throw console.error("Invalid Result!")
    }
    updateStats(gameCon);
    gameStatus.classList.add("show");
}
//returns true if four consecutive instances of a specific token
//false if otherwise
function checkFour(checker, arr) {
    let gotFour = false;
    // console.log(arr);
    let counter = 0;
    arr.forEach((item) => {
        // console.log(item);
        if (item.value == checker) {
            counter++
            // console.log(counter);
        }
        else {
            counter = 0;
            // console.log(counter);
        }
        if (counter === 4) {
            // console.log("counter is 4");
            gotFour = true;
        }
    })
    return gotFour;
};
function softResetGame() {
    cellEventRemover();
    gameStatus.classList.remove("show");
}
function getDias(state) {
    let diags = [];
    let result = [];
    let indexes = [[0, 8, 16, 24, 32, 40],
    [7, 15, 23, 31, 39],
    [14, 22, 30, 38],
    [1, 9, 17, 25, 33, 41],
    [2, 10, 18, 26, 34],
    [3, 11, 19, 27],
    [21, 15, 9, 3],
    [28, 22, 16, 10, 4],
    [35, 29, 23, 17, 11, 5],
    [36, 30, 24, 18, 12, 6],
    [37, 31, 25, 19, 13],
    [38, 32, 26, 20]]
    for (let i = 0; i < indexes.length; i++) {
        result = [];
        for (let j = 0; j < indexes[i].length; j++) {
            // console.log(indexes[i][j]);
            result.push(state[indexes[i][j]]);
        }
        diags.push(result);
    }
    return diags;
}
function getDias2(state) {
    //like print matrix, get diagonals
    //check if diagonal length is >4
    //add the diagonals to an array
    //check each diagonal with checkFour (gameTable.filter(tableElement => {
    //return tableElement.id === (diagonal number/array value)
    //});)
    //y represents row
    //x represents column
    let diaArr = [];
    console.log(state);
    const result = state.filter((cell) => cell.x === cell.y)
    if (fourOrMore(result)) {
        diaArr.push(result);
    }
    for (let adder = 2; adder <= 8; adder++) {
        const newResult = state.filter((cell) => -cell.x + adder === cell.y)
        if (fourOrMore(newResult)) {
            diaArr.push(newResult);
        }
    }
    // for (let adder = 1; adder <= 3; adder++) {
    //     const newResult = state.filter((cell) => -cell.x + adder === cell.y)
    //     if (fourOrMore(result)) {
    //         diaArr.push(result);
    //     }
    // }
    return diaArr;
}
function getDias3(state) {
    //hard-code accessing the diagonals with a length of four or more
    let diaArr = [];
    let result = [];
    for (let i = 3; i >= -1; i--) {
        console.log(i);
        try {
            result = state.filter((cell) => cell.y - i === cell.x);
        }
        catch {
            console.log(result, i);
        }
        if (fourOrMore(result)) {
            diaArr.push(result)
        }
    }
    for (let i = 3; i <= 5; i++) {
        result = state.filter((cell) => cell.y - i === -cell.x)
        if (fourOrMore(result)) {
            diaArr.push(result)
        }
    }
    for (let i = 6; i <= 8; i++) {
        result = state.filter((cell) => -cell.x + i === cell.y)
        if (fourOrMore(result)) {
            diaArr.push(result)
        }
    }
    for (let i = 2; i <= 3; i++) {
        result = state.filter((cell) => cell.x - i === cell.y)
        if (fourOrMore(result)) {
            diaArr.push(result)
        }
    }
    return diaArr;
}
function getDias4(state) {
    //hard-code accessing the diagonals with a length of four or more
    let diaArr = [];
    let result = [];
    for (let i = 3; i >= -1; i--) {
        result = state.filter((cell) => cell.y - i === cell.x)
        if (fourOrMore(result)) {
            diaArr.push(result)
        }
    }
    for (let i = 3; i <= 5; i++) {
        result = state.filter((cell) => cell.y - i === -cell.x)
        if (fourOrMore(result)) {
            diaArr.push(result)
        }
    }
    for (let i = 6; i <= 8; i++) {
        result = state.filter((cell) => -cell.x + i === cell.y)
        if (fourOrMore(result)) {
            diaArr.push(result)
        }
    }
    for (let i = 2; i <= 3; i++) {
        result = state.filter((cell) => cell.x - i === cell.y)
        if (fourOrMore(result)) {
            diaArr.push(result)
        }
    }
    return diaArr;
}
function printMatrix(state) {
    for (let row = 0; row < twoDARR.length; row++) {
        let column = 0;
        let rowTemp = row;
        let line = "";
        while (rowTemp >= 0) {
            let a = (twoDARR[rowTemp][column]).toString();
            // console.log(a);

            line += a;
            line += " ";
            rowTemp--;
            column++;
        }
        console.log(line);
    }
    for (let col = 1; col < twoDARR[0].length; col++) {
        let row = twoDARR.length - 1;
        let colTemp = col;
        let line = "";
        while (colTemp <= twoDARR.length - 1) {
            // console.log(twoDARR[row][colTemp])
            let a = (twoDARR[row][colTemp]).toString();
            line += a;
            line += " ";
            colTemp++;
            row--;
        }
        console.log(line);
    }
}
//returns true if the array passed has a length >=4
function fourOrMore(arr) {
    if (arr.length >= 4) {
        return true;
    }
}
function setCookie(name, value, daysToLive) {
    const date = new Date();
    date.setTime(date.getTime() + (daysToLive * 24 * 60 * 1000));
    let expires = "expires=" + date.toUTCString();
    document.cookie = `${name}=${value}; ${expires}`;
    console.log(`Setting cookie ${name} to ${value}`)
    console.log(getCookie(name));
};
function deleteCookie(name) {
    setCookie(name, null, null);
};
function getCookie(name) {
    const cDecoded = decodeURIComponent(document.cookie)
    const cArray = cDecoded.split("; ");
    for (let i = 0; i < cArray.length; i++) {
        const cookie = cArray[i];
        const [cookieName, cookieValue] = cookie.split("=");
        if (cookieName == name) {
            console.log(cookieValue)
            return Number(cookieValue);
        }
    };
    return null;
};