import { describe, expect, it } from "vitest";
import type { Array9Lenght } from "../types/Array9Lenght";
import { uniqueSubRow } from "./uniqueSubRow";


describe('unique sub row', ()=>{
    it('swaps elements for given number if not unique for subpart 1', ()=>{
        const arr:Array9Lenght=[1,2,3,4,5,6,7,8,9];
        expect(uniqueSubRow(1, 1, arr)).toEqual([4,2,3,1,5,6,7,8,9]);
    });

     it("doesn't swap elements for given number if unique for subpart 1", ()=>{
        const arr:Array9Lenght=[1,2,3,4,5,6,7,8,9];
        expect(uniqueSubRow(4, 1, arr)).toEqual([1,2,3,4,5,6,7,8,9]);
    });

     it('swaps elements for given number if not unique for subpart 2', ()=>{
        const arr:Array9Lenght=[1,2,3,4,5,6,7,8,9];
        expect(uniqueSubRow(4, 2, arr)).toEqual([1,2,3,7,5,6,4,8,9]);
    });

     it("doesn't swap elements for given number if unique for subpart 2", ()=>{
        const arr:Array9Lenght=[1,2,3,4,5,6,7,8,9];
        expect(uniqueSubRow(1, 2, arr)).toEqual([1,2,3,4,5,6,7,8,9]);
    });
})