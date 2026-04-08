import type { Array9Lenght } from "../types/Array9Lenght"
import type { Digit } from "../types/Digit"

/**
 * 
 * @param num - number to check if is contained
 * @param subpart - element of array to check
 * @param arr - 9 element array to operate on
 */
export function uniqueSubRow(num: Digit, subpart: 1 | 2 | 3, arr: Array9Lenght) {
    const arrCopy: Array9Lenght = [...arr]

    let start = -1;
    let stop = -1;

    if (subpart === 1) {
        start = 0;
        stop = 3;
    }

    if (subpart === 2) {
        start = 3;
        stop = 6;
    }

    const subArr: Digit[] = [...arr].slice(start, stop)
    for (let i = 0; i < 3; i++) {
         console.log(subArr,start,subArr[ i], num,subArr[i] === num)
        if (subArr[i] === num) {
           
            arrCopy[start + i] = arrCopy[stop];
            arrCopy[stop] = num;
        }
    }

    return arrCopy;
}