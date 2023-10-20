//inner loop: find current minimum
//outer loop: swap values
let array = [2, 8, 5, 3, 9, 4, 1];
function selectionSort(arr) {
    let swap = 0;
    let swappee;
    for (let i = 0; i < arr.length; i++) {
        let min = i;
        for (let j = i + 1; j < arr.length; j++) {
            console.log(`I: ${i}, J: ${j}, arr: ${arr[j]}`);
            console.log(`Comparing ${arr[i]} with ${arr[j]}`);
            if (arr[min] > arr[j]) {
                //set min index to j index
                min = j;
                swappee = j;
            }

        }
        swap = arr[i];
        arr[i] = arr[swappee];
        arr[swappee] = swap;
    }
    return arr;
}
console.log(selectionSort(array))