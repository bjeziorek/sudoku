import { describe, expect, it } from "vitest";
import { extractColumn } from "./extractColumn";
import type { Square } from "../types/Square";


describe('extracting column', ()=>{
    it('extracted numbers are the same than in original board array',()=>{
        const board: Square = [
            [1,2,3,4,5,6,7,8,9],
            [2,2,3,4,5,6,7,8,9],
            [3,2,3,4,5,6,7,8,9],
            [4,2,3,4,5,6,7,8,9],
            [5,2,3,4,5,6,7,8,9],
            [6,2,3,4,5,6,7,8,9],
            [7,2,3,4,5,6,7,8,9],
            [8,2,3,4,5,6,7,8,9],
            [9,2,3,4,5,6,7,8,9],
        ];
        expect(extractColumn(0,board)).toEqual([1,2,3,4,5,6,7,8,9])
        expect(extractColumn(1,board)).toEqual([2,2,2,2,2,2,2,2,2])
    })
})