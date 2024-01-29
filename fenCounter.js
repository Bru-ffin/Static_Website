//2 for loops that will print: 35-41 => 28-34 => 21-27 => 14-20 => 7-13 => 0-6
// for (let y = 5; y >= 0; y--) {
//     let n = 0;
//     // for (let x = )
//     // console.log(y * 7)
//     let firstEle = y * 7;
//     for (let x = 0; x < 7; x++) {
//         console.log(firstEle + x);
//         // n = n + 1;
//         // console.log(n);
//     }
// }

function tableMaker(rows, columns,) {
    let arr = [];
    let value;
    for (let i = rows - 1; i >= 0; i--) {
        for (let j = 0; j < columns; j++) {
            value = { x: j, y: i, state: "unused", value: null, id: i * columns + j };
            arr.push(value);
            console.log(value.id, value.x, value.y);
        }
    }
    return arr;
}
tableMaker(6, 7);

// for (let i = 6; i >= 0; i--) {
//     console.log(i);
// }