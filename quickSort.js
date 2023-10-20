//for program 1: bubble sort, for program 2: selection sort, for program 3: quick sort
//generate a random list of intergers between 1-10,000
//the list should be an array!
//sort it from lowest value to highest value
//print the list & the number of iterations used in the sorting
//run the program 5 times and see the average number of iterations and average time taken in ms
//increase the max integer to 1 million & a list of 10,000 random numbers
let array = [2, 6, 5, 3, 8, 7, 1, 0];
function quickSort(arr) {
    let length = arr.length
    let swap = 0;
    let pivotPoint = Math.floor(length / 2)
    let left = arr[0]
    let right = arr[length]
    let mid = arr[pivotPoint]
    if (left > mid) {
        //we are going to switch this with
    }
    //return pivotPoint

}
function partition() {

}
function swap() {

}
console.log(quickSort(array));