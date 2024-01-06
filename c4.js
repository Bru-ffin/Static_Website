const board = document.getElementById("board");
const beep = new Audio("beep2.mp3");
let gameTable = tableMaker(6, 7,);
const tokens = ["red", "yellow"];
cellCreator(gameTable);
cellEventAdder();
function tableMaker(rows, columns,) {
    let arr = [];
    let value;
    for (let i = 0; i < rows; i++) {
        for (let j = columns - 1; j >= 0; j--) {
            value = { x: j, y: i, state: "unused", value: null, id: i * columns + j };
            arr.push(value);
        }
    }
    return arr;
}
function cellCreator(table) {
    for (let i = table.length; i > 0; i--) {
        const cellDiv = document.createElement("div");
        cellDiv.id = table[i - 1].id.toString();
        cellDiv.className = "cell";
        cellDiv.innerHTML = `${table[i - 1].x}, ${table[i - 1].y} `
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
        document.getElementById(cell.id).classList.add("highlighted");
    })
}
function columnDeStyler(arr) {
    arr.forEach(cell => {
        document.getElementById(cell.id).classList.remove("highlighted");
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
    beep.play()
}
function mouseLeaver(e) {
    let column = columnFinder(parseInt(e.target.id), gameTable);
    columnDeStyler(column);
}
function cellClick(e) {
    let column = columnFinder(parseInt(e.target.id), gameTable);
    insertToken(column, tokens[0], gameTable)
}
function insertToken(column, token, table) {
    let cell = cellFinder(column)
    if (cell != null) {
        document.getElementById(cell.id).classList.add(token);
        table.find(cellElement => { return cellElement.id === cell.id }).state = "used"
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

