import { describe, expect, it } from "vitest";
import type { Square } from "../types/Square";
import { makeBoardUnique } from "./makeBoardUnique";

describe('make board unique', ()=>{

    const board:Square = [
        [1,2,3,4,5,6,7,8,9],
        [1,2,3,4,5,6,7,8,9],
        [1,2,3,4,5,6,7,8,9],
        [1,2,3,4,5,6,7,8,9],
        [1,2,3,4,5,6,7,8,9],
        [1,2,3,4,5,6,7,8,9],
        [1,2,3,4,5,6,7,8,9],
        [1,2,3,4,5,6,7,8,9],
        [1,2,3,4,5,6,7,8,9],
    ]

    it('all sub squares sums to 45', ()=>{
        expect(makeBoardUnique(board))//todo
    });

    it('all sub squares have unique numbers', ()=>{

    });

    it('all rows sums to 45', ()=>{

    });

    it('all rows have unique numbers', ()=>{

    });

    
    it('all columns sums to 45', ()=>{

    });

    it('all columns have unique numbers', ()=>{

    });
})