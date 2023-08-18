
document.addEventListener('DOMContentLoaded', () => {
    let gameCells = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
    const cellChosen = gameCells[Math.floor(Math.random() * gameCells.length)];
    const computerCell = document.getElementById(cellChosen);
    let userToken = "";
    let computerToken = "";
    const tokens = ["x", "o"];
    const gridItems = document.getElementsByClassName("grid-item");
    let result = "";
    let gameTable = [
        { x: 0, y: 0, state: "unused", value: null },
        { x: 1, y: 0, state: "unused", value: null },
        { x: 2, y: 0, state: "unused", value: null },
        { x: 0, y: 1, state: "unused", value: null },
        { x: 1, y: 1, state: "unused", value: null },
        { x: 2, y: 1, state: "unused", value: null },
        { x: 0, y: 2, state: "unused", value: null },
        { x: 1, y: 2, state: "unused", value: null },
        { x: 2, y: 2, state: "unused", value: null }
    ]
    initializeGame();
    // while (result !== "loss" && result !== "win") {
    ticTacToe();
    // }
    const resetButton = document.getElementById('reset')
    resetButton.addEventListener('click', () => {
        initializeGame();
        //playGame();
    })
    function initializeGame() {
        tokenPicker();
        for (let i = 0; i < gridItems.length; i++) {
            gridItems[i].addEventListener("click", userClick)
        }
    }
    function ticTacToe() {
        enableUserClick();
        userClick();
        disableUserClick();
        computerClick();
    }
    const getEmptyCells = gameTable.filter(row => {

        return row.state == "unused";
    })
    console.log(getEmptyCells)
    //will randomly return x or o (only call once per game)
    //no need to return values since this function is setting values to global variables
    function tokenPicker() {
        userToken = tokens[Math.floor(Math.random() * tokens.length)]
        if (userToken === "x") {
            computerToken = "o"
        }
        else {
            computerToken = "x"
        }
    }
    function userClick() {
        // console.log(this.id);
        //const cell = document.getElementById(String(this.id))
        if (userToken === "x") {
            console.log(this.classList)
            // this.classList.add("tokenX")
        }
        else {
            // this.classList.add("tokenO")
        }
        this.innerHTML = userToken;
        this.removeEventListener("click", userClick)
        cellRemover(gameCells, parseInt(this.id));
    }
    //remove from id from gameCells (computer's possible cell choices)
    function cellRemover(array, value) {
        var index = array.indexOf(value);
        array = array.splice(index, 1)
        console.log(array)
    }
    function enableUserClick() {
        for (let i = 0; i < gameCells.length; i++) {
            document.getElementById(gameCells[i]).addEventListener("click", userClick);
        }
    }
    function disableUserClick() {
        // for (let i = 0; i < gameCells.length; i++) {
        //     document.getElementById(gameCells[i]).removeEventListener("click", userClick);
        // }
    }

    function computerClick() {
        if (computerToken === "x") {
            computerCell.classList.add("tokenX")
        }
        else {
            computerCell.classList.add("tokenO")
        }
        computerCell.innerHTML = computerToken;

    }
    // function getCurrentToken() {
    //Is it currently X or O and which one is assigned to the Human player
    // }
    function editTable(table, cell) {
        let x, y;
        if (cell === 1) {
            x = 0;
            y = 0;
        }
        if (cell === 2) {
            x = 0
        }
    }
});