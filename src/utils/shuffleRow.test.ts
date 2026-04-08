import { describe, it, expect } from 'vitest'
import { shuffleRow } from './shuffleRow'


describe('shuffle board row', () => {

    it('check numbers uniques', () => {
        const shuffled = shuffleRow([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        expect(shuffled.filter(num => num === 1)).toHaveLength(1);
        expect(shuffled.filter(num => num === 2)).toHaveLength(1);
        expect(shuffled.filter(num => num === 3)).toHaveLength(1);
        expect(shuffled.filter(num => num === 4)).toHaveLength(1);
        expect(shuffled.filter(num => num === 5)).toHaveLength(1);
        expect(shuffled.filter(num => num === 6)).toHaveLength(1);
        expect(shuffled.filter(num => num === 7)).toHaveLength(1);
        expect(shuffled.filter(num => num === 8)).toHaveLength(1);
        expect(shuffled.filter(num => num === 9)).toHaveLength(1);
    });

    it('check if sum is 45', () => {
        expect(shuffleRow([1, 2, 3, 4, 5, 6, 7, 8, 9]).reduce((acc, val) => acc + val)).toBe(45)
    });
})