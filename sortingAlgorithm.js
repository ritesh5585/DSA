function bubbleSort(arr) {

    for (let i = 0; i <= arr.length; i++) {
        for (let j = 1; j <= arr.length; j++) {
            if (arr[i] > arr[j]) {
                arr[j] = arr[i]
                arr[i] = arr[i - 1]
            }
        }
    }
}