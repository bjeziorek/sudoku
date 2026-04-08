import type { Digit } from "../types/Digit";
import type { Square } from "../types/Square";

/**
 * 
 * @param squareNumber - board square, numbered from left to rigth, then next row, etc.
 * @param boardArray - board array
 */
export function extractSubSquare(squareNumber: Digit, boardArray:Square) {
    const extracted = [];

    switch (squareNumber) {
        case 1:
            for (let column = 0; column < 3; column++) {
                for (let row = 0; row < 3; row++) {
                    console.log('col:',column,'row:',row,extracted)
                    extracted.push(boardArray[column][row]);
                }
            }
            break;
        case 2:
            for (let column = 0; column < 3; column++) {
                for (let row = 3; row < 6; row++) {
                    extracted.push(boardArray[column][row]);
                }
            }
            break;
        case 3:
            for (let column = 0; column < 3; column++) {
                for (let row = 6; row < 9; row++) {
                    extracted.push(boardArray[column][row]);
                }
            }
            break;
        case 4:
            for (let column = 3; column < 6; column++) {
                for (let row = 0; row < 3; row++) {
                    extracted.push(boardArray[column][row]);
                }
            }
            break;
        case 5:
            for (let column = 3; column < 6; column++) {
                for (let row = 3; row < 6; row++) {
                    extracted.push(boardArray[column][row]);
                }
            }
            break;
        case 6:
            for (let column = 3; column < 6; column++) {
                for (let row = 6; row < 9; row++) {
                    extracted.push(boardArray[column][row]);
                }
            }
            break;
        case 7:
            for (let column = 6; column < 9; column++) {
                for (let row = 0; row < 3; row++) {
                    extracted.push(boardArray[column][row]);
                }
            }
            break;
        case 8:
            for (let column = 6; column < 9; column++) {
                for (let row = 3; row < 6; row++) {
                    extracted.push(boardArray[column][row]);
                }
            }
            break;
        case 9:
            for (let column = 6; column < 9; column++) {
                for (let row = 6; row < 9; row++) {
                    extracted.push(boardArray[column][row]);
                }
            }
            break;
    }

    return extracted;
}