// You are given a sorted array list containing n distinct integers in ascending order, and a target integer item. Your task is to write two separate functions to find the index of item in the array and count the total number of steps (comparisons) each approach takes:
// 1. simpleSearch(list, item) (Linear Search): Searches for the item sequentially from the first element to the last.
// 2. binarySearch(list, item) (Binary Search): Searches for the item by repeatedly dividing the search interval in half.
// If the item exists in the array, return its 0-based index (and log the steps taken). Otherwise, return null.

const myList = Array.from({ length: 50000000 }, (_, i) => (i + 1) * 2);

const target = 9800013;

function simplesearch(list, item) {
    let steps = 0;

    for(let i =0; i < list.length; i++){
        steps++; // Har check par 1 step badhao
        if(list[i] === item){
            console.log(`Simple Search: ${steps} steps mein mila!`);
            return i;
        }
        console.log(`Simple Search: ${steps} steps ke baad bhi nahi mila.`);
        return null;
    }
}

function binarySearch(list, item) {
    let low = 0;
    let high = list.length - 1;
    let steps = 0;

    while (low <= high) {
        steps++; // Har check par 1 step badhao
        let mid = Math.floor((low + high) / 2); 
        let guess = list[mid];

        if (guess === item) {
            console.log(`Binary Search: ${steps} steps mein mila!`);
            return mid;
        }
        if (guess > item) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }

    console.log(`Binary Search: ${steps} steps ke baad bhi nahi mila.`);
    return null;
}

binarySearch(myList, target);
simpleSearch(myList, target);