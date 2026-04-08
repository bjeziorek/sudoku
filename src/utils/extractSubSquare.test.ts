import { describe, expect, it } from "vitest";
import { extractSubSquare } from "./extractSubSquare";
import type { Square } from "../types/Square";

describe('sub square extraction',()=>{
    const square:Square = [
        [1,1,1,2,2,2,3,3,3],
        [1,1,1,2,2,2,3,3,3],
        [1,1,1,2,2,2,3,3,3],
        [4,4,4,5,5,5,6,6,6],
        [4,4,4,5,5,5,6,6,6],
        [4,4,4,5,5,5,6,6,6],
        [7,7,7,8,8,8,9,9,9],
        [7,7,7,8,8,8,9,9,9],
        [7,7,7,8,8,8,9,9,9],
    ]

    it('square 1 extraction is correct', ()=>{
        expect(extractSubSquare(1, square)).toEqual([1,1,1,1,1,1,1,1,1]);
    });

    it('square 2 extraction is correct', ()=>{
        expect(extractSubSquare(2, square)).toEqual([2,2,2,2,2,2,2,2,2]);
    });

    it('square 3 extraction is correct', ()=>{
        expect(extractSubSquare(3, square)).toEqual([3,3,3,3,3,3,3,3,3]);
    });

     it('square 4 extraction is correct', ()=>{
        expect(extractSubSquare(4, square)).toEqual([4,4,4,4,4,4,4,4,4]);
    });

      it('square 5 extraction is correct', ()=>{
        expect(extractSubSquare(5, square)).toEqual([5,5,5,5,5,5,5,5,5]);
    });

      it('square 6 extraction is correct', ()=>{
        expect(extractSubSquare(6, square)).toEqual([6,6,6,6,6,6,6,6,6]);
    });

      it('square 7 extraction is correct', ()=>{
        expect(extractSubSquare(7, square)).toEqual([7,7,7,7,7,7,7,7,7]);
    });

      it('square 8 extraction is correct', ()=>{
        expect(extractSubSquare(8, square)).toEqual([8,8,8,8,8,8,8,8,8]);
    });

      it('square 9 extraction is correct', ()=>{
        expect(extractSubSquare(9, square)).toEqual([9,9,9,9,9,9,9,9,9]);
    });
})