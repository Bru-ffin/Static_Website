const classX = 'x'
const classCircle = 'circle'
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]
const cellElements = document.querySelectorAll('[data-cell]')
const board = document.getElementById('board')
let circleTurn
startGame()
function startGame() {
    circleTurn = false
    cellElements.forEach(cell => {
        cell.addEventListener('click', handleClick, { once: true })
    })
    setBoardHoverClass()
}
function handleClick(e) {
    console.log('clicked');
    const cell = e.target;
    const currentClass = circleTurn ? classCircle : classX;
    placeMark(cell, currentClass);
    if (checkWin(currentClass)) {

    }
    swapTurns();
    setBoardHoverClass();
}
function placeMark(cell, currentClass) {
    cell.classList.add(currentClass)
}
function swapTurns() {
    circleTurn = !circleTurn
}
function setBoardHoverClass() {
    board.classList.remove(classX)
    board.classList.remove(classCircle)
    if (circleTurn) {
        board.classList.add(classCircle)
    }
}
function checkWin(currentClass) {
    return winningCombinations.some(combination => {

    })
}