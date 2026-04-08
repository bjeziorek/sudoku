import { describe, expect, it } from "vitest";
import { arrayCheck } from "./arrayCheck";

describe('rowCheck', ()=>{
        
    it('numbers are unique', ()=>{
        expect(arrayCheck([1,1,2,3,4,5,6,7,8])).toBe(false);
        expect(arrayCheck([1,2,3,4,5,6,7,8,9])).toBe(true);
    });

})