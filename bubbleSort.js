//for program 1: bubble sort, for program 2: selection sort, for program 3: quick sort
//generate a random list of intergers between 1-10,000
//the list should be an array!
//sort it from lowest value to highest value
//print the list & the number of iterations used in the sorting
//run the program 5 times and see the average number of iterations and average time taken in ms
//increase the max integer to 1 million & a list of 10,000 random numbers
let array = [7, 15, 2, 35, 3, 14, 9, 1, 54, 17];
let iter = 0;
// console.log(array);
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
function bubbleSort(arr) {
    let m = arr.length;
    let swap = 0;
    for (let j = m; j >= 2; j--) {
        for (let i = 0; i < j; i++) {
            if (arr[i] > arr[i + 1]) {
                swap = arr[i]
                arr[i] = arr[i + 1]
                arr[i + 1] = swap
                //console.log(arr)
                iter++
            }
        }
    }
    // console.log(arr)
}
let count = 1000;
// bubbleSort(array);
let newArr = arrGen(count, 1000000)
let start = Date.now();
bubbleSort(newArr);
let end = Date.now() - start;
console.log(`Time taken: ${end} ms; Elements: ${count}; Iterations: ${iter}`);
//-----------------------------------
count = 10000;
iter = 0;
newArr = arrGen(count, 1000000)
start = Date.now();
bubbleSort(newArr);
end = Date.now() - start;
console.log(`Time taken: ${end} ms; Elements: ${count}; Iterations: ${iter}`);
//----------------------------------
count = 100000;
iter = 0;
newArr = arrGen(count, 1000000)
start = Date.now();
bubbleSort(newArr);
end = Date.now() - start;
console.log(`Time taken: ${end} ms; Elements: ${count}; Iterations: ${iter}`);
//----------------------------------
count = 1000000;
iter = 0;
newArr = arrGen(count, 10000000)
start = Date.now();
bubbleSort(newArr);
end = Date.now() - start;
console.log(`Time taken: ${end} ms; Elements: ${count}; Iterations: ${iter}`);
