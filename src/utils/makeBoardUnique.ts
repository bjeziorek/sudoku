import type { Square } from "../types/Square";
import { uniqueSubRow } from "./uniqueSubRow";

export function makeBoardUnique(shuffledBoard: Square) {
    // algorithm
    // check subsquare 1, if it's fine then go to square two, if not
    //      check first 3 digits in first row, if any of them is not unique... well... they can't be not unique... so go to next row and check if there are any duplicates with row 1 (i===0)
    //      if there are then exchange not unique with any of digits from the seme row from left sub-squares
    // do the same for 3rd line

    // columns and rows for square one (later I'll make it universal for all sub squares)
    const rowStart = 0
    const columnStart = 0
    const columnStop = 3
    const uniqueSubSquares: Square = [...shuffledBoard];

  


    // const line1 = uniqueSubSquares[rowStart].slice(columnStart, columnStop)
    // const line2 = uniqueSubSquares[rowStart+1].slice(columnStart, columnStop)

    //     for (let col = columnStart; col < columnStop; col++) {
    //         if (line1.includes(uniqueSubSquares[rowStart + 1][col])) {
    //             const temp = uniqueSubSquares[rowStart + 1][col];
    //             uniqueSubSquares[rowStart + 1][col] = uniqueSubSquares[rowStart + 1][columnStop];
    //             uniqueSubSquares[rowStart + 1][columnStop] = temp;
    //         } else{console.log('doesnt include',line1,uniqueSubSquares[rowStart + 1][col] )}
    //     }
    //      for (let col = columnStart; col < columnStop; col++) {
    //         if (line1.includes(uniqueSubSquares[rowStart + 2][col]) || line2.includes(uniqueSubSquares[rowStart + 2][col])) {
    //             const temp = uniqueSubSquares[rowStart + 2][col];
    //             uniqueSubSquares[rowStart + 2][col] = uniqueSubSquares[rowStart + 2][columnStop];
    //             uniqueSubSquares[rowStart + 2][columnStop] = temp;
    //         }
    //     }

    return uniqueSubSquares;
}