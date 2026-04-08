/**
 * Checks if given sub array (row, column or subsquare) is correct. Requires all cells filled.
 * For allowing empty cells for player see playerRowCheck.
 * @param row number[] 
 * @returns boolean
 */

export function arrayCheck(row:number[]){
    return (row.filter(num=>num===1).length===1 &&
        row.filter(num=>num===2).length===1 &&
        row.filter(num=>num===3).length===1 &&
        row.filter(num=>num===4).length===1 &&
        row.filter(num=>num===5).length===1 &&
        row.filter(num=>num===6).length===1 &&
        row.filter(num=>num===7).length===1 &&
        row.filter(num=>num===8).length===1 &&
        row.filter(num=>num===9).length===1);
}