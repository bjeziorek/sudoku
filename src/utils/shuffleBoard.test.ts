import { describe, expect, it } from "vitest";
import { shuffleBoard } from "./shuffleBoard";

describe('shuffle board', ()=>{
    const board = shuffleBoard([
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
  ])

    it("row's lenght is 9", ()=>{
        expect(board[0].length).toBe(9);
        expect(board[1].length).toBe(9);
        expect(board[2].length).toBe(9);
        expect(board[3].length).toBe(9);
        expect(board[4].length).toBe(9);
        expect(board[5].length).toBe(9);
        expect(board[6].length).toBe(9);
        expect(board[7].length).toBe(9);
        expect(board[8].length).toBe(9);
    });

    it('number of rows is 9', ()=>{
        expect(board.length).toBe(9);
    });

    it('board is not null nor undefined', ()=>{
        expect(board).not.toBeNull();
        expect(board).not.toBeUndefined();
    })
})