let x, y;

let table = [
    { x: 0, y: 0, state: "used", value: "X" },
    { x: 1, y: 0, state: "unused", value: null },
    { x: 2, y: 0, state: "used", value: "O" },
    { x: 0, y: 1, state: "unused", value: null },
    { x: 1, y: 1, state: "used", value: "O" },
    { x: 2, y: 1, state: "used", value: "X" },
    { x: 0, y: 2, state: "used", value: "O" },
    { x: 1, y: 2, state: "unused", value: null },
    { x: 2, y: 2, state: "used", value: "X" }
]
const updateTable = table.map((row => {
}
))
function iterateTable() {

}
const getCell = table.filter(row => {
    return row.x === x && row.y === y;
})

const getEmptyCells = table.filter(row => {
    return row.state == "unused";
})
console.log(getCell)
console.log(getEmptyCells)
// function logElements() {
//     table.forEach(item => {
//         var x = item.state
//         console.log(x)
//     })
// }
// function updateElements(a, b, token) {
//     table.forEach(item => {
//         if (item.x == a && item.y == b) {
//             item.value = token
//             item.state = "used"
//         }
//         else {
//             console.log("Invalid update!")
//         }
//     })
// }

// function getRow(num) {
//     // console.log(table[num])
// }
// function getCol(num) {
//     table.forEach(row => {
//         row.forEach(col => {
//             if (col.indexOf() == num) {
//                 console.log(num, col)
//                 console.log(col)
//             }
//             else {
//                 console.log(`In else: num: ${num}, col: ${col}`)
//             }
//         })
//     })
//     // console.log(num)
// }
// function getDiaDown() {
//     // console.log(table[0][1])
//     // console.log(table[0][1])
// }
// function getDiaUp() {

// }
// // console.log(getCol(1))
// updateElements(1, 0, "X")