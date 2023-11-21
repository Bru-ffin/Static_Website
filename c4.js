const board = document.getElementById("board");
let gameTable = [
    { x: 0, y: 0, state: "unused", value: null, id: 0 },
    { x: 0, y: 1, state: "unused", value: null, id: 1 },
    { x: 0, y: 2, state: "unused", value: null, id: 3 },
    { x: 0, y: 3, state: "unused", value: null, id: 4 },
    { x: 0, y: 4, state: "unused", value: null, id: 5 },
    { x: 0, y: 5, state: "unused", value: null, id: 6 },
    { x: 0, y: 6, state: "unused", value: null, id: 7 },
    { x: 1, y: 0, state: "unused", value: null, id: 8 },
    { x: 1, y: 1, state: "unused", value: null, id: 9 },
    { x: 1, y: 2, state: "unused", value: null, id: 10 },
    { x: 1, y: 3, state: "unused", value: null, id: 11 },
    { x: 1, y: 4, state: "unused", value: null, id: 12 },
    { x: 1, y: 5, state: "unused", value: null, id: 13 },
    { x: 1, y: 6, state: "unused", value: null, id: 14 },
    { x: 2, y: 0, state: "unused", value: null, id: 15 },
    { x: 2, y: 1, state: "unused", value: null, id: 16 },
    { x: 2, y: 2, state: "unused", value: null, id: 17 },
    { x: 2, y: 3, state: "unused", value: null, id: 18 },
    { x: 2, y: 4, state: "unused", value: null, id: 19 },
    { x: 2, y: 5, state: "unused", value: null, id: 20 },
    { x: 2, y: 6, state: "unused", value: null, id: 21 },
    { x: 3, y: 0, state: "unused", value: null, id: 22 },
    { x: 3, y: 1, state: "unused", value: null, id: 23 },
    { x: 3, y: 2, state: "unused", value: null, id: 24 },
    { x: 3, y: 3, state: "unused", value: null, id: 25 },
    { x: 3, y: 4, state: "unused", value: null, id: 26 },
    { x: 3, y: 5, state: "unused", value: null, id: 27 },
    { x: 3, y: 6, state: "unused", value: null, id: 28 },
    { x: 4, y: 0, state: "unused", value: null, id: 29 },
    { x: 4, y: 1, state: "unused", value: null, id: 30 },
    { x: 4, y: 2, state: "unused", value: null, id: 31 },
    { x: 4, y: 3, state: "unused", value: null, id: 32 },
    { x: 4, y: 4, state: "unused", value: null, id: 33 },
    { x: 4, y: 5, state: "unused", value: null, id: 34 },
    { x: 4, y: 6, state: "unused", value: null, id: 35 },
    { x: 5, y: 0, state: "unused", value: null, id: 36 },
    { x: 5, y: 1, state: "unused", value: null, id: 37 },
    { x: 5, y: 2, state: "unused", value: null, id: 38 },
    { x: 5, y: 3, state: "unused", value: null, id: 39 },
    { x: 5, y: 4, state: "unused", value: null, id: 40 },
    { x: 5, y: 5, state: "unused", value: null, id: 41 },
    { x: 5, y: 6, state: "unused", value: null, id: 42 },
];
cellCreator(gameTable);
cellEventAdder();
function cellCreator(table) {
    for (let i = 0; i < table.length; i++) {
        const cellDiv = document.createElement("div");
        cellDiv.id = (i).toString();
        cellDiv.className = "cell";
        cellDiv.innerHTML = `${gameTable[i].x}, ${gameTable[i].y} `
        board.appendChild(cellDiv);
    }
}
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
function handleUserClick() {
    console.log("hi!")
}
function cellEventAdder() {
    const gridItems = document.querySelectorAll(".cell");
    for (let i = 0; i < gridItems.length; i++) {
        gridItems[i].addEventListener("click", handleUserClick, { once: true });
    }
}

