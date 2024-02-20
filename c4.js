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
const beep = new Audio("beep2.mp3");
let gameTable = tableMaker(6, 7,);
const tokens = ["red", "yellow"];
let currentToken = tokens[0];
const TTL = { red: "A", yellow: "B" }
cellCreator(gameTable);
cellEventAdder();
//(RESOLVED) tableMaker does not work.. gametables indexes are backwards.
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
}
function cellCreator(table) {
    table.forEach((cell) => {
        const cellDiv = document.createElement("div");
        cellDiv.id = cell.id.toString();
        cellDiv.className = "cell";
        cellDiv.innerHTML = `${cell.x} ${cell.y} ${cell.id} `
        let idex = cell.id;
        //console.log(table[idex].value)
        board.appendChild(cellDiv);
    })
}
function cellCreatorOld(table) {
    for (let i = table.length; i > 0; i--) {
        const cellDiv = document.createElement("div");
        cellDiv.id = table[i - 1].id.toString();
        cellDiv.className = "cell";
        // cellDiv.innerHTML = `${table[i - 1].x}, ${table[i - 1].y} `
        cellDiv.innerHTML = `${table[i - 1].id} `
        let idex = table[i - 1].id;
        console.log(table[idex].value)
        board.appendChild(cellDiv);
    }
}
//takes in a cell and finds the other cells in its column
function columnFinder(cell, table) {
    let element = table.find(cellElement => {
        return cellElement.id === cell
    })
    let column = table.filter(tableElement => {
        return tableElement.x === element.x
    });
    return column.sort((a, b) => b.id - a.id);
}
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
}
function columnStyler(arr) {
    arr.forEach(cell => {
        if (currentToken == tokens[0]) {
            document.getElementById(cell.id).classList.add("highlighted1");
        }
        else {
            document.getElementById(cell.id).classList.add("highlighted2");
        }

    })
}
function columnDeStyler(arr) {
    arr.forEach(cell => {
        document.getElementById(cell.id).classList.remove("highlighted1");
        document.getElementById(cell.id).classList.remove("highlighted2");
    })
}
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
}
function mouseLeaver(e) {
    let column = columnFinder(parseInt(e.target.id), gameTable);
    columnDeStyler(column);
}
function cellClick(e) {
    let column = columnFinder(parseInt(e.target.id), gameTable);
    insertToken(column, currentToken, gameTable)
    if (currentToken == tokens[0]) {
        currentToken = tokens[1];
    }
    else {
        currentToken = tokens[0];
    }
}
function insertToken(column, token, table) {
    let cell = cellFinder(column)
    if (cell != null) {
        document.getElementById(cell.id).classList.add(token);
        // console.log(cell.id);
        table.find(cellElement => { return cellElement.id === cell.id }).state = "used"
        table.find(cellElement => { return cellElement.id === cell.id }).value = token
        updateFEN(gameTable);
    }
}
function cellEventAdder() {
    const gridItems = document.querySelectorAll(".cell");
    for (let i = 0; i < gridItems.length; i++) {
        gridItems[i].addEventListener("mouseover", mouseHover);
        gridItems[i].addEventListener("mouseout", mouseLeaver);
        gridItems[i].addEventListener("click", cellClick);
    }
}
// function updateFEN(game) {
//     let fen = [];
//     for (let y = 5; y >= 0; y--) {
//         let blanks = 0;
//         // for (let x = )
//         // console.log(y * 7)
//         let firstEle = y * 7;
//         for (let x = 0; x < 7; x++) {
//             let index = firstEle + x;
//             console.log(x);
//             // console.log(game[index]);
//             if (game[index].value === null) {
//                 blanks++;
//             }
//             else {
//                 // console.log(`Currently at ${index}. Value is ${game[index].value}`)
//                 if (blanks > 0) {
//                     fen.push(blanks);
//                     blanks = 0;
//                 }
//                 fen.push(TTL[game[index].value]);
//                 console.log(fen);
//             }
//         }
//         if (blanks === 7) {
//             fen.push(blanks);
//         }
//     }
// }
function updateFEN(game) {
    let fen = '';
    for (let row = 0; row < 6; row++) {
        let blanks = 0;
        for (let col = 0; col < 7; col++) {
            const index = row * 7 + col;

            if (game[index].value === null) {
                blanks++;
            }
            else {
                if (blanks > 0) {
                    fen += blanks;
                    blanks = 0;
                }
                fen += TTL[game[index].value];
            }
        }
        if (blanks > 0) {
            fen += blanks;
        }
        if (row < 5) {
            fen += '/';
        }
    }
    fen += ' ' + (currentToken === 'red' ? 'R' : 'Y');

    console.log(fen);
    return fen;
}
