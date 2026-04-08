import {type Digit0 } from './../types/Digit';
import type { Square } from "../types/Square";

export function extractColumn(columnIndex: Digit0, arr:Square){
    const extracted = [];

    for(let i=0; i<arr.length; i++){
        extracted.push(arr[i][columnIndex])
    }

    return extracted;
}