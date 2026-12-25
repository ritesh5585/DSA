// let prompt = require("prompt-sync")()
// let n = Number(prompt("Enter a value: "))
// let arr = new Array(n)

// for (let i = 0; i < arr.length; i++) { 
//     arr[i] = prompt("Enter your number: ")
// }
// console.log(arr)

let arr = [10, 15, 42, 16, 82, 80, 81]
let max = arr[0], sec, temp = Array(arr.length)

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//         max = arr[i]
//     }
// }
// console.log("max:", max);

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//         sec = max
//         max = arr[i]
//     } else if (arr[i] > sec && arr[i] != max) {
//         sec = arr[i]
//     }
// }
// console.log("sec: ", sec)

// let i = arr.length - 1

// for(let j =0; j < temp.length;j++){
//     temp[j] = arr[i]
//     i--
// }

// let i = 0, j = arr.length - 1

// while (i < j) {
//     let temp = arr[i]
//     arr[i] = arr[j]
//     arr[j] = temp
//     i++
//     j--
// }
// console.log(arr)

function calculateSumAndMean(arr, n) {
    let sum = 0, mean, n = arr.length

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i]
    }
    mean = sum / n;
    return [sum, mean.toFixed(1)]
}

function findGreatestElementAndIndex(arr) {
    let max = arr[0], idx = 0

    for (let i = 1; i < arr.length; i++) {

        if (max < arr[i]) {
            max = arr[i]
            idx = i
        }
    }
    return [max, idx]

}

function findSecondGreatestElement(arr) {
    let max = -Infinity, sec = -Infinity
    for (let i = 0; i < arr.length; i++) {
        if (max < arr[i]) {
            sec = max
            max = arr[i]
        } else if (arr[i] > sec && arr[i] != max) {
            sec = arr[i]
        }

    }
    return sec
}

function copyAndReverseArray(arr) {
    let i = 0, j = arr.length - 1

    while (i < j) {
        let temp = arr[i]
        arr[i] = arr[j]
        arr[j] = temp
        i++
        j--
    }
    return arr

}

function leftRotateByOne(arr) {
    let firstEle = arr[0]
    for (let i = 0; i < arr.length - 1; i++) {
        arr[i] = arr[i + 1]
    }
    arr[arr.length - 1] = firstEle
}

function moveZerosToEnd(arr) {
    let pos = 0; // Jahan agla non-zero number aayega

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            arr[pos] = arr[i];
            pos++;
        }
    }

    while (pos < arr.length) {
        arr[pos] = 0;
        pos++;
    }

    return arr;
}

function moveZerosToEnd(arr) {
    let pos = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            [arr[pos], arr[i]] = [arr[i], arr[pos]];
            pos++;
        }
    }

    return arr;
}

function moveZerosToEnd(arr) {
     const temp = new Array(arr.length);

     let left = 0, right = arr.length - 1

     for (let i = 0; i < arr.length; i++) { 
          if(arr[i] !== 0){
               temp[left++] = arr[i]
          }else {
               temp[right--] = arr[i]
          }
     }
     return temp
}

