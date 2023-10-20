let iter = 0;
let swaps = 0;
function selectionSort(arr) {
    let swap = 0;
    let swappee;
    for (let i = 0; i < arr.length; i++) {
        let min = i;
        for (let j = i + 1; j < arr.length; j++) {
            // console.log(`I: ${i}, J: ${j}, arr: ${arr[j]}`);
            // console.log(`Comparing ${arr[i]} with ${arr[j]}`);
            if (arr[min] > arr[j]) {
                //set min index to j index
                min = j;
                swappee = j;
            }
            iter++;
        }
        swap = arr[i];
        arr[i] = arr[swappee];
        arr[swappee] = swap;
        swaps++
    }
    return arr;
}
function arrGen(items, limit) {
    if (typeof limit !== `number` || typeof items !== `number`) {
        console.log(`Invalid Input(s)!`)
        return;
    }
    let list = [];
    for (let i = 0; i !== items; i++) {
        list.push(Math.floor(Math.random() * limit))
    }
    return list;
}
let count = 1000;
iter = 0;
swaps = 0;
let arr = arrGen(count, 1000000);
let start = Date.now();
selectionSort(arr);
let end = Date.now() - start;
console.log(`Time taken: ${end} ms; Elements: ${count}; Iterations: ${iter} Swaps: ${swaps} Length: ${arr.length}`);
//----------------------------------
count = 10000;
iter = 0;
swaps = 0;
arr = arrGen(count, 1000000)
start = Date.now();
selectionSort(arr);
end = Date.now() - start;
console.log(`Time taken: ${end} ms; Elements: ${count}; Iterations: ${iter} Swaps: ${swaps} Length: ${arr.length}`);
//-----------------------------------
count = 100000;
iter = 0;
swaps = 0;
arr = arrGen(count, 1000000)
start = Date.now();
selectionSort(arr);
end = Date.now() - start;
console.log(`Time taken: ${end} ms; Elements: ${count}; Iterations: ${iter} Swaps: ${swaps} Length: ${arr.length}`);
//----------------------------------
count = 1000000;
iter = 0;
swaps = 0;
arr = arrGen(count, 10000000)
start = Date.now();
selectionSort(arr);
end = Date.now() - start;
console.log(`Time taken: ${end} ms; Elements: ${count}; Iterations: ${iter} Swaps: ${swaps} Length: ${arr.length}`);
//----------------------------------

